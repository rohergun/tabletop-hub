import boxesImg from "../assets/images/boxes-img.jpg";
import classicImg from "../assets/images/classic-img.jpg";
import coversImg from "../assets/images/game-covers-img.avif";
import mapImg from "../assets/images/map-img-strategy.jpg";

const tiles = [
    {src: mapImg, position: "center"},
    {src: boxesImg, position: "center"},
    {src: classicImg, position: "center"},
    {src: coversImg, position: "top"},
];

function AuthBackground() {
    return (
        <div className="authBackground" aria-hidden="true">
            {tiles.map((tile) => (
                <img
                    key={tile.src}
                    src={tile.src}
                    alt=""
                    style={{objectPosition: tile.position}}
                />
            ))}
        </div>
    );
}

export default AuthBackground;
