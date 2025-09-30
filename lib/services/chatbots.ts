
export const loadChatbots = async (session: any, projectId: number) => {
  try {
    useAxiosInterceptorWithSession(session);
    const res = await axiosInstance.get(`/ragconfig?project_id=${projectId}`);
    console.log("chatbots", res.data);
    return res.data;
  } catch (error) {
    console.error(error);
    throw error;
  }
};

export const chatResponse = async (session: any, message: any) => {
  try {
    useAxiosInterceptorWithSession(session);
    const res = await axiosInstance.post("/chat", message);
    return res.data;
  } catch (error) {
    console.error(error);
    throw error;
  }
};

export const deleteChatbot = async (session: any, projectId: number) => {
  try {
    useAxiosInterceptorWithSession(session);
    const res = await axiosInstance.delete(`/ragconfig/${projectId}`);
    return res.data;
  } catch (error) {
    console.error(error);
    throw error;
  }
};
/////////////////////