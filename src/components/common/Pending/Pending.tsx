import { createPortal } from "react-dom";
import Loading from "../Loading/Loading";
const Pending = () => {
    return (
        <>
                {
                    createPortal(
                        <div className="fixed inset-0 z-1000 flex items-center justify-center bg-white/70">
                            <Loading cx="w-20 h-20" />
                        </div>,
                        document.body
                    )
                }
        </>

    )
    
}
export default Pending