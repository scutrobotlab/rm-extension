// @ts-ignore
import OSS from '@summer-lights/ali-oss';
import { RoboMasterBBSApi } from "@/utils/robomaster/auth";

// 阿里云 OSS 客户端单例
export class AliOSS {
  private static instance: OSS;

  private constructor() {
  }

  public static async GetInstance(): Promise<OSS> {
    if (!AliOSS.instance) {
      AliOSS.instance = await NewOSSClient();
    }
    return AliOSS.instance;
  }
}

// 新建 Aliyun OSS 客户端
export async function NewOSSClient(): Promise<AliOSS> {
  const stsResp = await RoboMasterBBSApi.developersServerRestFileOssStsPost();
  const stsData = stsResp.data.data;

  return new OSS({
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
  })
}