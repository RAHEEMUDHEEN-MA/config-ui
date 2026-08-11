// material-ui
import { createTheme } from '@mui/material/styles';

// third-party
import { presetPalettes, generate } from '@ant-design/colors';

// project import
import ThemeOption from './theme';
// import config from '../config';
let fontFamily = 'Inter';

// ==============================|| DEFAULT THEME - PALETTE  ||============================== //

const Palette = (mode) => {
  const colors = presetPalettes;
  // Override primary color (mapped to blue in theme/index.js) with custom brand color
  colors.blue = generate('#1e293b');

  const greyPrimary = [
    '#ffffff',
    '#fafafa',
    '#f5f5f5',
    '#f0f0f0',
    '#d9d9d9',
    '#bfbfbf',
    '#8c8c8c',
    '#595959',
    '#262626',
    '#141414',
    '#000000'
  ];
  const greyAscent = ['#fafafa', '#bfbfbf', '#434343', '#1f1f1f'];
  const greyConstant = ['#fafafb', '#e6ebf1'];

  colors.grey = [...greyPrimary, ...greyAscent, ...greyConstant];

  const paletteColor = ThemeOption(colors);

  return createTheme({
    palette: {
      FontFamly: fontFamily,
      mode,
      common: {
        black: '#000',
        white: '#fff'
      },
      color: {
        // button
        transparent: 'transparent',
        // ListView
        listHead2: '#6E6E6E',
        ListCell2: '#6E6E6E'
      },
      status: {
        new: '',
        created: '#3498DB',
        inprogress: '#F1C40F',
        active: '#2ECC71',
        suspended: '#AAAAAA',
        default: '#cdd5df'
      },
      brand: {
        dark: '#1e293b',
        darkHover: '#0f172a',
        surface: '#ffffff',
        background: '#f4f6f8',
        border: '#e2e8f0',
        borderHover: '#cbd5e1',
        textMuted: '#64748b',
        textLightMuted: '#94a3b8',
        textPrimary: '#334155',
        surfaceHover: '#f8fafc'
      },
      ...paletteColor,
      text: {
        primary: paletteColor.grey[700],
        secondary: paletteColor.grey[500],
        disabled: paletteColor.grey[400]
      },
      action: {
        disabled: paletteColor.grey[300]
      },
      divider: paletteColor.grey[200],
      background: {
        paper: paletteColor.grey[0],
        default: paletteColor.grey.A50
      }
    }
  });
};

export default Palette;
