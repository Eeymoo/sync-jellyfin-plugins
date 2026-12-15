/**
 * 从已翻译的 manifest 中提取「原文 -> 翻译后字段」的映射，用于增量翻译
 * 翻译后的字段格式为 "译文<br><br>原文: 原始文本"
 * @param {Array|null} previousTranslated
 * @returns {Object} { description: Map, changelog: Map }
 */
function buildTranslationLookup(previousTranslated) {
    const lookup = { description: new Map(), changelog: new Map() };
    if (!Array.isArray(previousTranslated)) return lookup;

    const extractOriginal = (text) => {
        if (typeof text !== 'string') return null;
        const markers = ['<br><br>原文: ', '\n\n原文: '];
        for (const marker of markers) {
            const idx = text.indexOf(marker);
            if (idx !== -1) {
                const translated = text.slice(0, idx).trim();
                const original = text.slice(idx + marker.length);
                // 旧版在接口失败时也可能拼接两份原文，不能据此认定翻译成功。
                return translated && translated !== original.trim() ? original : null;
            }
        }
        return null;
    };

    for (const project of previousTranslated) {
        if (!project) continue;
        const origDesc = extractOriginal(project.description);
        if (origDesc !== null) {
            lookup.description.set(origDesc, project.description);
        }
        if (Array.isArray(project.versions)) {
            for (const version of project.versions) {
                if (!version) continue;
                const origCL = extractOriginal(version.changelog);
                if (origCL !== null) {
                    lookup.changelog.set(origCL, version.changelog);
                }
            }
        }
    }
    return lookup;
}

/**
 * 翻译项目数据中的指定字段（增量翻译）
 * @param {Array} projects - 本次获取的原始项目数据
 * @param {Array|null} previousTranslated - 上一次已翻译的项目数据，用于复用
 * @param {BaiduTranslator|null} translator - 本轮翻译器
 */
async function translateProjectData(projects, previousTranslated, translator) {
    const { TRANSLATION_TARGET_LANGUAGE, TRANSLATION_SOURCE_LANGUAGE } = process.env;
    try {
        const targetLang = TRANSLATION_TARGET_LANGUAGE || 'zh';
        const sourceLang = TRANSLATION_SOURCE_LANGUAGE || 'auto';

        console.log(`Translation config: ${sourceLang} -> ${targetLang}`);

        // 构建增量翻译查找表：原文 -> 已翻译字段
        const lookup = buildTranslationLookup(previousTranslated);
        console.log(`  📚 增量翻译查找表: ${lookup.description.size} 条 description, ${lookup.changelog.size} 条 changelog`);

        const translatedProjects = JSON.parse(JSON.stringify(projects));

        for (const project of translatedProjects) {
            console.log(`Translating project: ${project.name || 'Unknown'}`);

            if (project.description) {
                const cached = lookup.description.get(project.description);
                if (cached !== undefined) {
                    project.description = cached;
                    console.log(`  ♻️ Reusing previous translation for description`);
                } else if (translator && shouldTranslateText(project.description)) {
                    try {
                        const originalDescription = project.description;
                        const translated = await translator.translate(originalDescription, sourceLang, targetLang);
                        if (translated.trim() !== originalDescription.trim()) {
                            project.description = `${translated}<br><br>原文: ${originalDescription}`;
                        }
                        console.log(`  ✓ Translated description to ${targetLang}`);
                    } catch (error) {
                        console.warn(`  ✗ Failed to translate description:`, error.message);
                    }
                } else {
                    console.log(`  ⏭️ Skipping description (already translated or empty)`);
                }
            }

            if (project.versions) {
                for (const version of project.versions) {
                    if (version.changelog) {
                        const cached = lookup.changelog.get(version.changelog);
                        if (cached !== undefined) {
                            version.changelog = cached;
                            console.log(`  ♻️ Reusing previous translation for changelog (v${version.version})`);
                        } else if (translator && shouldTranslateText(version.changelog)) {
                            try {
                                const originalChangelog = version.changelog;
                                const translated = await translator.translate(originalChangelog, sourceLang, targetLang);
                                if (translated.trim() !== originalChangelog.trim()) {
                                    version.changelog = `${translated}<br><br>原文: ${originalChangelog}`;
                                }
                                console.log(`  ✓ Translated changelog (v${version.version}) to ${targetLang}`);
                            } catch (error) {
                                console.warn(`  ✗ Failed to translate changelog:`, error.message);
                            }
                        } else {
                            console.log(`  ⏭️ Skipping changelog (v${version.version}) (already translated or empty)`);
                        }
                    }
                }
            }
        }

        console.log('Project data translation completed.');

        return translatedProjects;
    } catch (error) {
        console.error('Project data translation failed:', error.message);
        return projects;
    }
}

function shouldTranslateText(text) {
    if (!text || typeof text !== 'string' || text.trim() === '') {
        return false;
    }

    const translationPattern = /<br><br>原文:\s/;
    if (translationPattern.test(text)) {
        return false;
    }

    if (text.includes('<br><br>原文: ')) {
        return false;
    }

    const oldTranslationPattern = /\n\n原文:\s/;
    if (oldTranslationPattern.test(text)) {
        return false;
    }

    if (text.includes('\n\n原文: ')) {
        return false;
    }

    if (text.trim().length < 3) {
        return false;
    }

    const nonTranslatablePattern = /^[\d\s\.\-_,;:!()\[\]{}\/\\@#$%^&*+=<>?|`~"']*$/;
    if (nonTranslatablePattern.test(text.trim())) {
        return false;
    }

    return true;
}

function buildVersionLinks(item, baseUrl) {
    const versions = Object.keys(item.versions);
    const defaultVersion = item.defaultVersion ?? versions[0];
    if (!versions.includes(defaultVersion)) {
        throw new Error(`${item.name} 未配置默认版本 ${defaultVersion} 的镜像`);
    }
    const versionUrls = {};
    for (const version of versions) {
        const { title, description, userAgentVersion } = item.versions[version];
        versionUrls[version] = {
            translated: `${baseUrl}/manifest-${version}.json`,
            original: `${baseUrl}/manifest-original-${version}.json`,
            title,
            description,
            userAgentVersion: userAgentVersion || version,
        };
    }
    return {
        repositoryUrl: versionUrls[defaultVersion].translated,
        originalRepositoryUrl: versionUrls[defaultVersion].original,
        versionUrls,
    };
}

// 同一清单覆盖多个 Jellyfin 版本时，避免较旧服务器的兼容包被挤出最近五版。
function selectPluginVersions(versions, keepLatestPerAbi = false) {
    const sorted = [...versions].sort((a, b) => new Date(b.timestamp) - new Date(a.timestamp));
    if (!keepLatestPerAbi) return sorted.slice(0, 5);
    const seen = new Set();
    return sorted.filter(({ targetAbi }, index) => {
        const keep = index < 5 || (targetAbi && !seen.has(targetAbi));
        seen.add(targetAbi);
        return keep;
    });
}

module.exports = { translateProjectData, buildVersionLinks, selectPluginVersions };
