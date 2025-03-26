

// import TextAnimateHuruf from "../utils/TextAnimateHuruf";
// import TextAnimateKata from "../utils/TextAnimateKata";
// import ProjectPotrait from "../utils/ProjectPotrait";
import { ToastContainer, toast, Slide } from 'react-toastify';

function NotFound() {
    const notify = () => toast.success('Successfully Sent', {
        position: "bottom-center",
        autoClose: 5000,
        hideProgressBar: false,
        closeOnClick: true,
        pauseOnHover: true,
        draggable: true,
        progress: undefined,
        theme: "dark",
        transition: Slide,
    });
    return (
        <div>
            
            <button onClick={notify}>Notify!</button>
            <ToastContainer
                position="bottom-center"
                autoClose={5000}
                hideProgressBar={false}
                newestOnTop
                closeOnClick
                rtl={false}
                pauseOnFocusLoss
                draggable
                pauseOnHover
                theme="dark"
                transition={Slide}
            />
            <div className="h-screen"></div>
            {/* <svg viewBox="0 0 243 243">
                <filter >

                </filter>
            </svg>
         
            <TextAnimateHuruf />
            <div className="h-screen"></div>
            <p>test</p>
            <TextAnimateKata >WDAAWD</TextAnimateKata>
            <div className="h-screen"></div>
            <ProjectPotrait /> */}
        </div>
    )


}

export default NotFound;
