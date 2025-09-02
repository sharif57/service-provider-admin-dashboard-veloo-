import { FaAngleRight } from "react-icons/fa6";
import { NavLink, Outlet } from "react-router-dom";
import { routeLinkGenerators } from "../../../utils/routeLinkGenerators";
import { dashboardItems } from "../../../constants/router.constants";


const Setting = () => {

  return (
    <div className="rounded-lg py-4  shadow-lg mt-8 bg-white">
      <h3 className="text-2xl text-black mb-4 pl-5  ">Settings</h3>
      <div>
        {routeLinkGenerators(dashboardItems)
          .filter(({ children }) => children && children.length > 0) // Ensure only items with children are processed
          .map(({  children }, indx) => (
            <div key={indx} className="space-y-4 container mx-auto  pt-4 ">
              {children.map(({ subName, subPath,  }, inx) => (
                <NavLink
                  key={inx}
                  to={`/${subPath}`}
className="flex bg-white justify-between items-center p-4 border-t border-t-[#9CA3AF]"
                >
                  <span className="text-[#272727] text-xl"> {subName}</span>
                  <div className="text-lg font-medium text-gray-800">
                    <FaAngleRight color="black" />
                  </div>
                </NavLink>
              ))}
            </div>
          ))}
      </div>
      <div className="p-[24px] pt-0.5">
        <Outlet />
      </div>
    </div>
  )
}

export default Setting
