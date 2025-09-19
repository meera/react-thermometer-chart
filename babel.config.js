module.exports = function (api) {
	api.cache(true);

	const presets = [
		"@babel/preset-env",
		[
			"@babel/preset-react",
			{
				runtime: "automatic", // New JSX transform for React 17+
				development: process.env.NODE_ENV === "development",
			}
		]
	];
	const plugins = [];

	return {
		presets,
		plugins
	};
};