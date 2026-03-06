import classNames from 'classnames'
import type { CommonProps } from '@/@types/common'

interface LogoProps extends CommonProps {
    type?: 'full' | 'streamline'
    mode?: 'light' | 'dark'
    imgClass?: string
    logoWidth?: number
    logoHeight?: number
}

const Logo = (props: LogoProps) => {
    const { type = 'full', mode = 'light', className, style, logoWidth } = props

    const P = {
        cornflower: '#4996ff',
        springGreen: '#05eb76',
        pastelOrange: '#f0ad4e',
        white: '#ffffff',
        darkGray: '#90a4ae',
        bgNavy: '#1b2035',
    }

    const VW = 480
    const VH = 130
    const width = logoWidth || (type === 'full' ? 180 : 50)
    const height = (width / VW) * VH

    // Ajustar colores basados en el modo si es necesario, pero siguiendo la referencia "Dark Navy"
    const textColor = mode === 'dark' ? P.white : '#1e293b' // slate-800 para modo claro

    if (type === 'streamline') {
        return (
            <div
                className={classNames('logo', className)}
                style={{ ...style, width, height }}
            >
                <svg
                    width={width}
                    height={height}
                    viewBox="0 6 100 120"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                >
                    <text
                        x="10"
                        y="100"
                        fontFamily="'Roboto Mono', monospace"
                        fontSize="120"
                        fontWeight="700"
                        fill={P.cornflower}
                    >{`{`}</text>
                </svg>
            </div>
        )
    }

    return (
        <div
            className={classNames('logo', className)}
            style={{ ...style, width, height }}
        >
            <svg
                width={width}
                height={height}
                viewBox={`0 0 ${VW} ${VH}`}
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                role="img"
                aria-label="clg-soft logo"
            >
                {/* Llave izquierda { */}
                <text
                    x="18"
                    y="100"
                    fontFamily="'Roboto Mono', monospace"
                    fontSize="88"
                    fontWeight="700"
                    fill={P.cornflower}
                >{`{`}</text>

                {/* clg */}
                <text
                    x="94"
                    y="94"
                    fontFamily="'Roboto Mono', monospace"
                    fontSize="56"
                    fontWeight="700"
                    fill={P.springGreen}
                >
                    clg
                </text>

                {/* - */}
                <text
                    x="202"
                    y="94"
                    fontFamily="'Roboto Mono', monospace"
                    fontSize="56"
                    fontWeight="400"
                    fill={P.pastelOrange}
                >
                    -
                </text>

                {/* soft */}
                <text
                    x="228"
                    y="94"
                    fontFamily="'Roboto Mono', monospace"
                    fontSize="56"
                    fontWeight="700"
                    fill={textColor}
                >
                    soft
                </text>

                {/* Llave derecha } */}
                <text
                    x="398"
                    y="100"
                    fontFamily="'Roboto Mono', monospace"
                    fontSize="88"
                    fontWeight="700"
                    fill={P.cornflower}
                >{`}`}</text>
            </svg>
        </div>
    )
}

export default Logo
