module.exports = {
	presets: [
		'@babel/preset-env',
		'@babel/preset-react', // This preset is necessary to handle JSX
		'@babel/preset-typescript'
	],
	plugins: ['babel-plugin-react-compiler']
};
