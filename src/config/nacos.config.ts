/* eslint-disable prettier/prettier */
import { NacosConfigClient } from 'nacos';
import { NacosModel } from '../types/index';

export const EnvConfiguration = async () => {
  const nacosGroup = 'DEFAULT_GROUP';

  const configClient = new NacosConfigClient({
    serverAddr: process.env.NACOS_SERVERADDR,
    namespace: process.env.NACOS_NAMESPACE,
    identityKey: process.env.NACOS_IDENTITYKEY,
    identityValue: process.env.NACOS_IDENTITYVALUE,
  });

  const content = await configClient.getConfig(
    process.env.NACOS_ENV,
    nacosGroup,
  );

  const formattedData = JSON.parse(content) as NacosModel;
  for (const key in formattedData) {
    process.env[`${key}`] = formattedData[key];
  }

  configClient.subscribe(
    {
      dataId: process.env.NACOS_ENV,
      group: nacosGroup,
    },
    (content: string) => {
      const formattedVariables = JSON.parse(content) as NacosModel;
      return formattedVariables;
    },
  );

  return formattedData;
};
