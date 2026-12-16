/**
 * This file tests the package
 * * Using older node versions that are not supported by Jest
 * * No javascript transformation is done by the test runner
 *   ESM is tested as is
 */
const uvu = require('uvu');
const assert = require('assert');
const path = require('path');
const fs = require('fs');
const os = require('os');
const {lilconfig, lilconfigSync, defaultLoaders} = require('..');
const {cosmiconfig, cosmiconfigSync} = require('cosmiconfig');
const {transpileModule} = require('typescript');

const dirname = path.join(__dirname, 'load');
/** @type {import('../index').LoaderSync} */
const tsLoader = (_, content) => {
	const res = transpileModule(content, {}).outputText;
	// biome-ignore lint: it is a test
	return eval(res);
};

const tsLoaderSuit = uvu.suite('ts-loader');

tsLoaderSuit('sync', () => {
	const filepath = path.join(dirname, 'test-app.ts');
	const relativeFilepath = filepath.slice(process.cwd().length + 1);
	const options = {
		loaders: {
			'.ts': tsLoader,
		},
	};
	const expected = {
		config: {
			typescript: true,
		},
		filepath,
	};
	const result = lilconfigSync('test-app', options).load(relativeFilepath);
	const ccResult = cosmiconfigSync('test-app', options).load(relativeFilepath);

	assert.deepStrictEqual(result, expected);
	assert.deepStrictEqual(ccResult, expected);
});

tsLoaderSuit('async', async () => {
	const filepath = path.join(dirname, 'test-app.ts');
	const relativeFilepath = filepath.slice(process.cwd().length + 1);
	const options = {
		loaders: {
			'.ts': tsLoader,
		},
	};
	const expected = {
		config: {
			typescript: true,
		},
		filepath,
	};
	const result = await lilconfig('test-app', options).load(relativeFilepath);
	const ccResult = await cosmiconfig('test-app', options).load(
		relativeFilepath,
	);

	assert.deepStrictEqual(result, expected);
	assert.deepStrictEqual(ccResult, expected);
});

tsLoaderSuit.run();

const esmProjectSuit = uvu.suite('esm-project');
esmProjectSuit('async search js', async () => {
	const stopDir = __dirname;
	const filepath = path.join(stopDir, 'esm-project', 'esm.config.js');
	const searchFrom = path.join(stopDir, 'esm-project', 'a', 'b', 'c');

	const options = {
		searchPlaces: ['esm.config.js'],
		stopDir,
	};

	const config = {esm: true};

	const result = await lilconfig('test-app', options).search(searchFrom);
	const ccResult = await cosmiconfig('test-app', options).search(searchFrom);

	assert.deepStrictEqual(result, {config, filepath});
	assert.deepStrictEqual(ccResult, {config, filepath});
});

esmProjectSuit('async search mjs', async () => {
	const stopDir = __dirname;
	const filepath = path.join(stopDir, 'esm-project', 'esm.config.mjs');
	const searchFrom = path.join(stopDir, 'esm-project', 'a', 'b', 'c');

	const options = {
		searchPlaces: ['esm.config.mjs'],
		stopDir,
	};

	const config = {esm: true};

	const result = await lilconfig('test-app', options).search(searchFrom);
	const ccResult = await cosmiconfig('test-app', options).search(searchFrom);

	assert.deepStrictEqual(result, {config, filepath});
	assert.deepStrictEqual(ccResult, {config, filepath});
});

esmProjectSuit('async search cjs', async () => {
	const stopDir = __dirname;
	const filepath = path.join(stopDir, 'esm-project', 'esm.config.cjs');
	const searchFrom = path.join(stopDir, 'esm-project', 'a', 'b', 'c');

	const options = {
		searchPlaces: ['esm.config.cjs'],
		stopDir,
	};

	const config = {cjs: true};

	const result = await lilconfig('test-app', options).search(searchFrom);
	const ccResult = await cosmiconfig('test-app', options).search(searchFrom);

	assert.deepStrictEqual(result, {config, filepath});
	assert.deepStrictEqual(ccResult, {config, filepath});
});

esmProjectSuit.run();

const cjsProjectSuit = uvu.suite('cjs-project');
cjsProjectSuit('async search js', async () => {
	const stopDir = __dirname;
	const filepath = path.join(stopDir, 'cjs-project', 'cjs.config.js');
	const searchFrom = path.join(stopDir, 'cjs-project', 'a', 'b', 'c');

	const options = {
		searchPlaces: ['cjs.config.js'],
		stopDir,
	};

	const config = {cjs: true};

	const result = await lilconfig('test-app', options).search(searchFrom);
	const ccResult = await cosmiconfig('test-app', options).search(searchFrom);

	assert.deepStrictEqual(result, {config, filepath});
	assert.deepStrictEqual(ccResult, {config, filepath});
});

cjsProjectSuit('async search mjs', async () => {
	const stopDir = __dirname;
	const filepath = path.join(stopDir, 'cjs-project', 'cjs.config.mjs');
	const searchFrom = path.join(stopDir, 'cjs-project', 'a', 'b', 'c');

	const options = {
		searchPlaces: ['cjs.config.mjs'],
		stopDir,
	};

	const config = {esm: true};

	const result = await lilconfig('test-app', options).search(searchFrom);
	const ccResult = await cosmiconfig('test-app', options).search(searchFrom);

	assert.deepStrictEqual(result, {config, filepath});
	assert.deepStrictEqual(ccResult, {config, filepath});
});

cjsProjectSuit('async search cjs', async () => {
	const stopDir = __dirname;
	const filepath = path.join(stopDir, 'cjs-project', 'cjs.config.cjs');
	const searchFrom = path.join(stopDir, 'cjs-project', 'a', 'b', 'c');

	const options = {
		searchPlaces: ['cjs.config.cjs'],
		stopDir,
	};

	const config = {cjs: true};

	const result = await lilconfig('test-app', options).search(searchFrom);
	const ccResult = await cosmiconfig('test-app', options).search(searchFrom);

	assert.deepStrictEqual(result, {config, filepath});
	assert.deepStrictEqual(ccResult, {config, filepath});
});

cjsProjectSuit.run();

const defaultLoaderSuit = uvu.suite('js-default-loader');

defaultLoaderSuit('loads js file', async () => {
	const filepath = path.join(__dirname, 'load', 'test-app.js');
	const result = await defaultLoaders['.js'](filepath, '');

	assert.deepStrictEqual(result, {jsTest: true});
});

defaultLoaderSuit('loads cjs file', async () => {
	const filepath = path.join(__dirname, 'load', 'test-app.cjs');
	const result = await defaultLoaders['.cjs'](filepath, '');

	assert.deepStrictEqual(result, {jsTest: true});
});

defaultLoaderSuit('loads mjs file', async () => {
	const filepath = path.join(__dirname, 'load', 'test-app.mjs');
	const result = await defaultLoaders['.mjs'](filepath, '');

	assert.deepStrictEqual(result, {jsTest: true});
});

defaultLoaderSuit.run();

const jsonRefreshSuite = uvu.suite('sync-json-refresh');

for (const method of ['load', 'search']) {
	for (const cache of [true, false]) {
		jsonRefreshSuite(
			`${method} reads the latest JSON with cache=${cache}`,
			() => {
				const dirname = fs.mkdtempSync(
					path.join(os.tmpdir(), 'lilconfig-refresh-'),
				);
				const filename = '.test-apprc.json';
				const filepath = path.join(dirname, filename);
				const explorer = lilconfigSync('test-app', {
					cache,
					searchPlaces: [filename],
					stopDir: dirname,
				});
				const read = () =>
					method === 'load'
						? explorer.load(filepath)
						: explorer.search(dirname);

				try {
					const original = {config: {version: 1}, filepath};
					const updated = {config: {version: 2}, filepath};
					fs.writeFileSync(filepath, JSON.stringify(original.config));
					const initial = read();
					assert.deepStrictEqual(initial, original);

					fs.writeFileSync(filepath, JSON.stringify(updated.config));
					if (cache) {
						assert.strictEqual(read(), initial);
						if (method === 'load') explorer.clearLoadCache();
						else explorer.clearSearchCache();
					}

					assert.deepStrictEqual(read(), updated);
				} finally {
					if (fs.existsSync(filepath)) fs.unlinkSync(filepath);
					fs.rmdirSync(dirname);
				}
			},
		);
	}
}

jsonRefreshSuite.run();

for (const [name, createExplorer] of [
	['async', lilconfig],
	['sync', lilconfigSync],
]) {
	const bomSuite = uvu.suite(`utf8-bom-${name}`);
	let dirname;
	const config = {message: '\uFEFFvalue'};

	bomSuite.before.each(() => {
		dirname = fs.mkdtempSync(path.join(os.tmpdir(), 'lilconfig-bom-'));
	});

	bomSuite.after.each(() => {
		for (const filename of fs.readdirSync(dirname)) {
			fs.unlinkSync(path.join(dirname, filename));
		}
		fs.rmdirSync(dirname);
	});

	for (const [filename, contents] of [
		['package.json', {'test-app': config}],
		['.test-apprc.json', config],
		['.test-apprc', config],
	]) {
		for (const method of ['load', 'search']) {
			bomSuite(`${method} ${filename} with a leading BOM`, async () => {
				const filepath = path.join(dirname, filename);
				fs.writeFileSync(filepath, `\uFEFF${JSON.stringify(contents)}`);
				const explorer = createExplorer('test-app', {
					searchPlaces: [filename],
					stopDir: dirname,
				});

				const result = await explorer[method](
					method === 'load' ? filepath : dirname,
				);

				assert.deepStrictEqual(result, {config, filepath});
			});
		}
	}

	bomSuite('ignores package.json without the requested property', async () => {
		fs.writeFileSync(
			path.join(dirname, 'package.json'),
			'\uFEFF{"name":"test-app"}',
		);
		const explorer = createExplorer('test-app', {stopDir: dirname});

		assert.strictEqual(await explorer.search(dirname), null);
	});

	bomSuite.run();
}
