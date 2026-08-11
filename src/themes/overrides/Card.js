// overrides.js
export default function Card() {
    return {
      MuiCard: {
        styleOverrides: {
          root: {
            borderRadius: '12px', // Customize the border radius here
          },
        },
      },
      // Add other component overrides here
    };
  }

// ==============================|| OVERRIDES - CARD CONTENT ||============================== //

// export default function Card() {
//   return {
//     MuiCardContent: {
//       styleOverrides: {
//         root: {
//                       borderRadius: '15px', // Customize the border radius here
//           // '&:last-child': {
//           //   paddingBottom: 20
//           // }
//         }
//       }
//     }
//   };
// }
