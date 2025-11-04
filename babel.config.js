const nativeWindBabel = require('nativewind/babel');

module.exports = function (api) {
  api.cache(true);
  
  // Get NativeWind babel config
  const nativeWindConfig = nativeWindBabel();
  
  // Filter out the JSX transform plugin since React Native preset handles it
  const nativeWindPlugins = nativeWindConfig.plugins.filter(plugin => {
    if (Array.isArray(plugin) && plugin[0] === '@babel/plugin-transform-react-jsx') {
      return false; // React Native preset already handles JSX
    }
    return true;
  });
  
  return {
    presets: ['module:@react-native/babel-preset'],
    plugins: nativeWindPlugins,
  };
};
