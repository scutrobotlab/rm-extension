// @ts-ignore
import OSS from '@summer-lights/ali-oss';
import { RoboMasterBBSApi } from "@/utils/robomaster/auth";
import { DevelopersServerRestFileOssStsPost200ResponseData } from "@/utils/robomaster/openapi";

export interface OSSClient {
  client: OSS,
  data: DevelopersServerRestFileOssStsPost200ResponseData,
}

// 新建 Aliyun OSS 客户端
export async function NewOSSClient(fileName: string): Promise<OSSClient> {
  const stsResp = await RoboMasterBBSApi.developersServerRestFileOssStsPost('', {
    objectKey: '',
    fileName: fileName,
  });
  const stsData = stsResp.data.data;

  const oss = new OSS({
    region: stsData.region,
    accessKeyId: stsData.accessKeyId,
    accessKeySecret: stsData.accessKeySecret,
    stsToken: stsData.securityToken,
    bucket: stsData.cloudBucketName,
    secure: true,
    useFetch: true,
    authorizationV4: true,
    refreshSTSToken: async () => {
      const refreshResp = await RoboMasterBBSApi.developersServerRestFileOssStsPost();
      const stsData = refreshResp.data.data;
      return {
        accessKeyId: stsData.accessKeyId,
        accessKeySecret: stsData.accessKeySecret,
        stsToken: stsData.securityToken,
      };
    },
  });

  return {
    client: oss,
    data: stsData,
  };
}