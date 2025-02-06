import { useState, useRef, useEffect } from "react";
import { Mail, LogOut, KeyRound, UserCircle } from "lucide-react";
import { useNavigate, useLocation } from "react-router-dom";
import defaultUser from "../../assets/Images/defaulimageUser.png";

export function UserDropdown({ user, onLogout }) {
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef(null);
  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    function handleClickOutside(e) {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
        setIsOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, [isOpen]);

  useEffect(() => {
    setIsOpen(false);
  }, [location]);

  return (
    <div className="relative" ref={dropdownRef}>
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="flex items-center gap-2 hover:bg-gray-100 p-2 rounded-lg"
      >
        <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center ring-2 ring-[#0771B7] ">
          <img
            src={defaultUser}
            alt="avatar"
            className="w-full h-full rounded-full"
          />
        </div>
      </button>

      {isOpen && (
        <div className="absolute right-0 top-full mt-2 w-72 bg-white rounded-lg shadow-lg py-4">
          <div className="px-4">
            <div className="">
              <button
                onClick={onLogout}
                className="relative w-full border border-[#175CD3] py-2 text-blue-600 font-medium text-center bg-white rounded-full flex items-center justify-center gap-2 overflow-hidden group"
              >
                <span className="absolute rounded-full inset-0 bg-[#175CD3] transform scale-0 group-hover:scale-100 transition-transform duration-500 ease-out"></span>
                <span className="relative z-10 text-blue-600 group-hover:text-white transition-colors duration-500 flex items-center gap-2 ease-out text-sm">
                  <LogOut size={18} />
                  Log out
                </span>
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
