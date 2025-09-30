
const loadProjects = async (session: any) => {
  try {
    useAxiosInterceptorWithSession(session);
    const res = await axiosInstance.get("/projects");
    console.log("projects", res.data);
    return res.data;
  } catch (error) {
    console.error(error);
    throw error;
  }
};

const deleteProject = async (session: any, projectId: number) => {
  try {
    useAxiosInterceptorWithSession(session);
    const res = await axiosInstance.delete(`/projects/${projectId}`);
    return res;
  } catch (error) {
    console.error(error);
    throw error;
  }
};

export { deleteProject, loadProjects };
/////////////////////