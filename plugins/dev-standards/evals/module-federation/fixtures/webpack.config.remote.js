const { ModuleFederationPlugin } = require('@module-federation/enhanced/webpack');

module.exports = {
  entry: './src/index.js',
  plugins: [
    new ModuleFederationPlugin({
      name: 'orders',
      filename: 'remoteEntry.js',
      exposes: {
        './OrderList': './src/OrderList',
      },
      shared: {
        react: { requiredVersion: '^17.0.2' },
        'react-dom': { requiredVersion: '^17.0.2' },
      },
    }),
  ],
};
