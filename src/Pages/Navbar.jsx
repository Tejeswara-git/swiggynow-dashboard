const navbar = ({
  showregisterhandle,
  showloginhandle,
  showwelcomehandle,
  showlogouthandle,
  showlogout,
  showfirmtitle,
}) => {
  return (
    <div className="navsection">
      <div className="company">
        <p style={{ cursor: "pointer" }} onClick={showwelcomehandle}>
          VENDOR DASHBOARD
        </p>
      </div>
      <p>FIRM NAME: {showfirmtitle} </p>
      <div className="userAuth">
        {!showlogout ? (
          <>
            <span style={{ cursor: "pointer" }} onClick={showloginhandle}>
              Login
            </span>
            /
            <span style={{ cursor: "pointer" }} onClick={showregisterhandle}>
              Register
            </span>
          </>
        ) : (
          <span onClick={showlogouthandle}>LOGOUT</span>
        )}
      </div>
    </div>
  );
};

export default navbar;
