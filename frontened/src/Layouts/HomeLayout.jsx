import { Outlet } from "react-router-dom";





const HomeLayout = () => {
  return (
    <div>
        <div className="">
<Outlet></Outlet>
        </div>
    </div>
  )
}
export default HomeLayout;