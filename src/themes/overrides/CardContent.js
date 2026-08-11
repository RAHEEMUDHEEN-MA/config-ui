// ==============================|| OVERRIDES - CARD CONTENT ||============================== //

export default function CardContent() {
  return {
    MuiCardContent: {
      styleOverrides: {
        root: {
          padding: "0px",
          marginTop:"20px",
          '&:last-child': {
            paddingBottom: 20
          }
        }
      }
    }
  };
}
