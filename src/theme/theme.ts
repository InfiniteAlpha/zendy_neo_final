export const theme = {
colors: {
primaryBlue: '#16B3CE',
secondaryGreen: '#A4F1B5',
backgroundGradient: ['#16B3CE', '#A4F1B5'],
cardGradient: ['#D4F5F7', '#CAFDCF'],
text: '#2C3333',
accent: '#FFD6A5',
backgroundLight: '#F4FBF7',
},
typography: {
heading: { fontSize: 24, fontWeight: 'bold' as const },
body: { fontSize: 16, fontWeight: 'normal' as const },
caption: { fontSize: 12, fontWeight: "300" },
},
spacing: {
xs: 4, s: 8, m: 16, l: 24, xl: 32,
},
radius: {
s: 8, m: 16, l: 24,
},
shadows: {
card: {
shadowColor: '#16B3CE',
shadowOffset: { width: 0, height: 2 },
shadowOpacity: 0.1,
shadowRadius: 8,
elevation: 4,
},
},
};

export const useTheme = () => theme;
