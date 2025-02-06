
import layoutReducer from './slices/layoutSlice'
import authReducer from './slices/authSlice'
import { commonApi } from './slices/commonSlice';
// // import { categoryApi } from "./api/apihandler/categorySlice";
const rootReducer = {
  // layout,
  // auth,
  // authReducer,
  // commonReducer,
  // serials: serialReducer,
  commonSlice: commonApi,
  layout: layoutReducer,
    auth: authReducer,
};
export default rootReducer;
