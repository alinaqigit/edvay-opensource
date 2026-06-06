'use client';

function RayCluster() {
    return (
        <div className="absolute inset-0 overflow-hidden pointer-events-none z-0">
            <div
                className="absolute pointer-events-none"
                style={{
                    filter: 'blur(35px)',
                    top: '10%',
                    right: '-5%',
                    width: '55%',
                    height: '100%',
                    opacity: 1,
                    transform: 'rotate(25deg)',
                    transformOrigin: 'top right',
                }}
            >
                <div
                    className="absolute"
                    style={{
                        width: '12%',
                        height: '180%',
                        top: 0,
                        left: '5%',
                        background: 'linear-gradient(180deg, rgba(255, 140, 0, 0.9) 0%, rgba(255, 140, 0, 0.4) 50%, rgba(255, 140, 0, 0) 100%)',
                        filter: 'blur(0px)',
                        transform: 'rotate(12deg)',
                        transformOrigin: 'top center',
                        opacity: 1,
                    }}
                />
                <div
                    className="absolute"
                    style={{
                        width: '12%',
                        height: '180%',
                        top: 0,
                        left: '20%',
                        background: 'linear-gradient(180deg, rgba(255, 140, 0, 0.85) 0%, rgba(255, 140, 0, 0.35) 50%, rgba(255, 140, 0, 0) 100%)',
                        filter: 'blur(0px)',
                        transform: 'rotate(6deg)',
                        transformOrigin: 'top center',
                        opacity: 0.8,
                    }}
                />
                <div
                    className="absolute"
                    style={{
                        width: '12%',
                        height: '180%',
                        top: 0,
                        left: '35%',
                        background: 'linear-gradient(180deg, rgba(255, 140, 0, 0.8) 0%, rgba(255, 140, 0, 0.3) 50%, rgba(255, 140, 0, 0) 100%)',
                        filter: 'blur(0px)',
                        transform: 'rotate(0deg)',
                        transformOrigin: 'top center',
                        opacity: 0.9,
                    }}
                />
                <div
                    className="absolute"
                    style={{
                        width: '12%',
                        height: '180%',
                        top: 0,
                        left: '50%',
                        background: 'linear-gradient(180deg, rgba(255, 140, 0, 0.85) 0%, rgba(255, 140, 0, 0.35) 50%, rgba(255, 140, 0, 0) 100%)',
                        filter: 'blur(0px)',
                        transform: 'rotate(-6deg)',
                        transformOrigin: 'top center',
                        opacity: 0.85,
                    }}
                />
                <div
                    className="absolute"
                    style={{
                        width: '12%',
                        height: '180%',
                        top: 0,
                        left: '65%',
                        background: 'linear-gradient(180deg, rgba(255, 140, 0, 0.8) 0%, rgba(255, 140, 0, 0.3) 50%, rgba(255, 140, 0, 0) 100%)',
                        filter: 'blur(0px)',
                        transform: 'rotate(-12deg)',
                        transformOrigin: 'top center',
                        opacity: 0.75,
                    }}
                />
                <div
                    className="absolute"
                    style={{
                        width: '12%',
                        height: '180%',
                        top: 0,
                        left: '80%',
                        background: 'linear-gradient(180deg, rgba(255, 140, 0, 0.75) 0%, rgba(255, 140, 0, 0.25) 50%, rgba(255, 140, 0, 0) 100%)',
                        filter: 'blur(0px)',
                        transform: 'rotate(-18deg)',
                        transformOrigin: 'top center',
                        opacity: 0.7,
                    }}
                />
            </div>
        </div>
    );
}

export default RayCluster;