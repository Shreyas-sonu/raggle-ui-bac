
export const loadDataFiles = async (session: any, projectId: number) => {
  try {
    useAxiosInterceptorWithSession(session);
    const res = await axiosInstance.get(
      `/datasource/project?project_id=${projectId}`
    );
    console.log("data sources", res.data);
    return res.data;
  } catch (error) {
    console.error(error);
    throw error;
  }
};

export const deleteDataFile = async (session: any, datafileId: number) => {
  try {
    useAxiosInterceptorWithSession(session);
    const res = await axiosInstance.delete(
      `/datasource/?data_source_id=${datafileId}`
    );
    console.log("deleted data source", res.data);
    return res.data;
  } catch (error) {
    console.error(error);
    throw error;
  }
};
/////////////////////