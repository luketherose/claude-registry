const { ModuleFederationPlugin } = require('@module-federation/enhanced/webpack');

module.exports = {
  entry: './src/index.js',
  plugins: [
    new ModuleFederationPlugin({
      name: 'shell',
      remotes: {
        orders: 'orders@http://localhost:3001/remoteEntry.js',
      },
      shared: {
        react: { requiredVersion: '^18.3.1' },
      },
    }),
  ],
};
