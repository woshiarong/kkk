const base = {
    get() {
        return {
            url : "http://localhost:8080/kaoqinguanli/",
            name: "kaoqinguanli",
            // 退出到首页链接
            indexUrl: 'http://localhost:8080/kaoqinguanli/front/index.html'
        };
    },
    getProjectName(){
        return {
            projectName: "基于springboot企业员工考勤管理的系统"
        } 
    }
}
export default base
