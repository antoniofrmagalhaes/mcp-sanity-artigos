import { createClient } from "next-sanity";
import { sanityEnv } from "../env";

export const sanityClient = sanityEnv.hasRequiredConfig
  ? createClient({
      projectId: sanityEnv.projectId,
      dataset: sanityEnv.dataset,
      apiVersion: sanityEnv.apiVersion,
      token: sanityEnv.token,
      useCdn: false,
    })
  : null;
