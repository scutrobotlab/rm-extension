import { Configuration, DefaultApi } from "@/utils/robomaster/openapi";

export const BaseUrl = "https://bbs.robomaster.com";
export const RoboMasterBBSApi = new DefaultApi(new Configuration({ basePath: BaseUrl }));