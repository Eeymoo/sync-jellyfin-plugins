const assert = require('node:assert/strict');
const { test } = require('node:test');
const { BaiduTranslator } = require('../scripts/translator');
const { translateProjectData, buildVersionLinks, selectPluginVersions } = require('../scripts/plugin-manifest');
const intro = require('../original-manifest-list.json').find(repo => repo.tags.includes('intro-skipper'));

test('IntroSkipper 默认使用 12.x，三个版本各有独立的原始和翻译镜像', () => {
    const base = 'https://mirror.example/plugins/IntroSkippers_Repo';
    const links = buildVersionLinks(intro, base);
    assert.equal(links.repositoryUrl, base + '/manifest-12.0.json');
    assert.equal(links.originalRepositoryUrl, base + '/manifest-original-12.0.json');
    for (const [version, ua] of [['12.0', '12.0.0'], ['10.11', '10.11.0'], ['10.10.7', '10.10.7']]) {
        assert.equal(links.versionUrls[version].userAgentVersion, ua);
        assert.equal(links.versionUrls[version].translated, base + '/manifest-' + version + '.json');
        assert.equal(links.versionUrls[version].original, base + '/manifest-original-' + version + '.json');
    }
    const changed = buildVersionLinks({ ...intro, defaultVersion: '10.11' }, base);
    assert.equal(changed.repositoryUrl, links.versionUrls['10.11'].translated);
    assert.throws(() => buildVersionLinks({ ...intro, defaultVersion: 'missing' }, base), /未配置默认版本/);
});

test('12.x 保留最近五版之外每种目标 ABI 的最新兼容包', () => {
    const releases = ['12.0', '12.0', '12.1', ...Array(6).fill('12.4')].map((targetAbi, timestamp) => ({
        targetAbi, timestamp,
    }));
    const selected = selectPluginVersions(releases, intro.versions['12.0'].keepLatestPerAbi);
    assert.deepEqual(selected.map(v => v.timestamp), [8, 7, 6, 5, 4, 2, 1]);
    assert.deepEqual(selectPluginVersions(releases).map(v => v.timestamp), [8, 7, 6, 5, 4]);
});

test('跳过历史清单中的异常版本列表，仍复用有效的说明和更新日志', async () => {
    const previous = [
        null,
        { description: '说明\n\n原文: Description', versions: {} },
        { versions: [null, { changelog: '修复<br><br>原文: Fixed' }] },
    ];
    const projects = [{ description: 'Description', versions: [{ changelog: 'Fixed' }] }];
    const [plugin] = await translateProjectData(projects, previous, null);
    assert.equal(plugin.description, previous[1].description);
    assert.equal(plugin.versions[0].changelog, previous[2].versions[1].changelog);
});

class CleanTranslator extends BaiduTranslator {
    // 模拟每轮同步使用全新的工作目录。
    loadCache() {}
}

test('旧清单拼接了两份原文时仍可重试翻译', async () => {
    const projects = [{ description: 'Original', versions: [{ changelog: 'Fixed' }] }];
    const previous = [{
        description: 'Original<br><br>原文: Original',
        versions: [{ changelog: 'Fixed\n\n原文: Fixed' }],
    }];
    const translator = { translate: async text => text === 'Original' ? '新译文' : '已修复' };
    const [plugin] = await translateProjectData(projects, previous, translator);
    assert.match(plugin.description, /^新译文/);
    assert.match(plugin.versions[0].changelog, /^已修复/);
});

test('没有本地缓存时也能复用同文翻译，强制翻译和更换语言时重新请求', async () => {
    let calls = 0;
    const client = {
        async post(_, params) {
            calls++;
            return { data: { trans_result: [{ dst: params.get('q') }] } };
        },
    };
    const projects = [{ description: '插件说明', versions: [{ changelog: '修复错误' }] }];
    let unchangedKeys = [];
    for (let run = 0; run < 3; run++) {
        const translator = new CleanTranslator('test', 'test', { client, unchangedKeys });
        const result = await translateProjectData(projects, run ? projects : null, translator);
        assert.deepEqual(result, projects);
        unchangedKeys = JSON.parse(JSON.stringify([...translator.unchangedKeys]));
        assert.equal(unchangedKeys.length, 2);
        assert.equal(calls, 2);
    }
    const forced = new CleanTranslator('test', 'test', { client, unchangedKeys, force: true });
    await translateProjectData([{ description: '插件说明' }], null, forced);
    assert.equal(calls, 3);
    const other = new CleanTranslator('test', 'test', { client, unchangedKeys });
    const target = process.env.TRANSLATION_TARGET_LANGUAGE || 'zh';
    await other.translate('插件说明', process.env.TRANSLATION_SOURCE_LANGUAGE || 'auto', target === 'zh' ? 'en' : 'zh');
    assert.equal(calls, 4);
});

test('接口报错或返回空译文时不记录成功，原文不变也能重试', async () => {
    const responses = [
        { error_code: '54003', error_msg: 'rate limited' },
        { trans_result: [] },
        { trans_result: [{ dst: '插件说明' }] },
    ];
    const client = { post: async () => ({ data: responses.shift() }) };
    const translator = new CleanTranslator('test', 'test', { client });
    const projects = [{ description: '插件说明' }];
    for (const expectedSize of [0, 0, 1]) {
        assert.deepEqual(await translateProjectData(projects, null, translator), projects);
        assert.equal(translator.unchangedKeys.size, expectedSize);
        assert.equal(translator.translationCache.size, expectedSize);
    }
    assert.equal(responses.length, 0);
});
