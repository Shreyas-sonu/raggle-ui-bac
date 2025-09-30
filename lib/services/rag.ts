import {
  axiosInstance,
  useAxiosInterceptor,
  useAxiosInterceptorWithSession,
} from "../axiosInstance";

const prepareRagTask = async (
  session: any,
  payload: { projectId: number; ragId: number }
) => {
  const custom_payload = {
    project_id: payload.projectId,
    rag_id: payload.ragId,
  };
  try {
    useAxiosInterceptorWithSession(session);
    const res = await axiosInstance.post(
      "/ragconfig/prepare_rag_task",
      custom_payload
    );
    console.log("projects", res.data);
    return res.data;
  } catch (error) {
    console.error("errorr", error);
    throw error;
  }
};

const isRagTrainingReady = async (session: any, projectId: number) => {
  try {
    useAxiosInterceptorWithSession(session);
    const res = await axiosInstance.get(`ragconfig/trainingready/${projectId}`);
    console.log("is training ready", res);
    return res.data;
  } catch (err) {
    console.error("errror", err);
    throw err;
  }
};
export { isRagTrainingReady, prepareRagTask };
/////////////////////