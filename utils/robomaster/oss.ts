// @ts-ignore
import OSS from '@summer-lights/ali-oss';
import { RoboMasterBBSApi } from "@/utils/robomaster/auth";
import { DevelopersServerRestFileOssStsPost200ResponseData } from "@/utils/robomaster/openapi";

// 阿里云 OSS 客户端单例
export class AliOSS {
  private static instance: OSSClient;

  private constructor() {
  }

  public static async GetInstance(): Promise<OSSClient> {
    if (!AliOSS.instance) {
      AliOSS.instance = await NewOSSClient();
    }
    return AliOSS.instance;
  }
}

export interface OSSClient {
  client: OSS,
  data: DevelopersServerRestFileOssStsPost200ResponseData,
}

// 新建 Aliyun OSS 客户端
export async function NewOSSClient(): Promise<OSSClient> {
  const stsResp = await RoboMasterBBSApi.developersServerRestFileOssStsPost();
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