import logoBlack from "@/assets/lifeandhomes-logo-black.png";
import logoWhite from "@/assets/lifeandhomes-logo-white.png";

const Logo = () => {
  return (
    <>
      <img
        src={logoBlack}
        className="w-full h-auto dark:hidden"
        alt="Life and Homes"
      />
      <img
        src={logoWhite}
        className="w-full h-auto hidden dark:block"
        alt="Life and Homes"
      />
    </>
  );
};

export { Logo };
