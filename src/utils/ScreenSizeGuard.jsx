import { useEffect, useState } from "react";

const ScreenSizeGuard = ({ children }) => {
    const minWidth = 200;
    const [isTooSmall, setIsToSmall] = useState(window.innerWidth < minWidth);

    useEffect(() => {
        const handleReize = () => {
            setIsToSmall(window.innerWidth < minWidth);
        };

        window.addEventListener("resize", handleReize);

        handleReize();

        return () => window.removeEventListener("resize", handleReize);
    }, []);

    if (isTooSmall) {
        return (
            <div className="flex h-screen w-full justify-center items-center bg-bg text-ink p-4">
                <div>
                    <h1 className="text-xl font-display font-semibold">Oops! Layar Terlalu Kecil</h1>
                    <p className="mt-2 text-muted">
                        Untuk pengalaman terbaik, silakan gunakan perangkat dengan lebar layar minimal 200px.
                    </p>
                </div>
            </div>
        );
    }
    return children;
};

export default ScreenSizeGuard;
