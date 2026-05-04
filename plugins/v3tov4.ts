import plugin from 'tailwindcss/plugin'

const containerSizes = {
  'xs': '20rem',
  'sm': '24rem',
  'md': '28rem',
  'lg': '32rem',
  'xl': '36rem',
  '2xl': '42rem',
  '3xl': '48rem',
  '4xl': '56rem',
  '5xl': '64rem',
  '6xl': '72rem',
  '7xl': '80rem'
}

const v4Spacing: Record<string | number, string> = {}
for (let i = 0; i <= 400; i++) {
  const value = i * 0.25
  v4Spacing[value] = `${value}rem`
  if (value % 1 !== 0) {
    const key = value.toString().replace('.', '-')
    v4Spacing[key] = `${value}rem`
  }
}

const viewportUnits: Record<string, string> = {}
const vUnits = ['vw', 'vh', 'svw', 'svh', 'lvw', 'lvh', 'dvw', 'dvh', 'cqi', 'cqh', 'cqw', 'cqb', 'cqmin', 'cqmax']
for (let i = 1; i <= 100; i++) {
  vUnits.forEach(unit => {
    viewportUnits[`${i}${unit}`] = `${i}${unit}`
  })
}
viewportUnits['screen'] = '100vw'
viewportUnits['screen-h'] = '100vh'

export default plugin(function({ 
  addUtilities, 
  matchUtilities, 
  theme, 
  addVariant
}) {
  
  const logicalMap = {
    'ms': ['margin-inline-start'],
    'me': ['margin-inline-end'],
    'mi': ['margin-inline'],
    'mbs': ['margin-block-start'],
    'mbe': ['margin-block-end'],
    'mb-v4': ['margin-block'],
    'ps': ['padding-inline-start'],
    'pe': ['padding-inline-end'],
    'pi': ['padding-inline'],
    'pbs': ['padding-block-start'],
    'pbe': ['padding-block-end'],
    'pb-v4': ['padding-block'],
    'start': ['inset-inline-start'],
    'end': ['inset-inline-end'],
    'inset-s': ['inset-inline-start'],
    'inset-e': ['inset-inline-end'],
    'inset-i': ['inset-inline'],
    'inset-b-v4': ['inset-block'],
    'border-s': ['border-inline-start-width'],
    'border-e': ['border-inline-end-width'],
    'border-bs': ['border-block-start-width'],
    'border-be': ['border-block-end-width'],
    'rounded-s': ['border-start-start-radius', 'border-end-start-radius'],
    'rounded-e': ['border-start-end-radius', 'border-end-end-radius'],
    'rounded-ss': ['border-start-start-radius'],
    'rounded-se': ['border-start-end-radius'],
    'rounded-es': ['border-end-start-radius'],
    'rounded-ee': ['border-end-end-radius']
  }

  Object.entries(logicalMap).forEach(([key, properties]) => {
    matchUtilities({
      [key]: (value) => {
        const declarations: Record<string, string> = {}
        properties.forEach(prop => {
          declarations[prop] = value
        })
        return declarations
      }
    }, {
     values: { 
        ...(theme('spacing') as Record<string, string>),
        ...(theme('borderWidth') as Record<string, string>),
        ...(key.includes('rounded') ? theme('borderRadius') as Record<string, string> : {}),
        'auto': 'auto'
      }
    })
  })

  addUtilities({
    '.size-fit': { width: 'fit-content', height: 'fit-content' },
    '.size-min': { width: 'min-content', height: 'min-content' },
    '.size-max': { width: 'max-content', height: 'max-content' }
  })

  matchUtilities({
    'bg-v4': (color) => ({
      '--tw-bg-opacity': '1',
      'background-color': `color-mix(in oklab, ${color}, transparent calc(100% - var(--tw-bg-opacity) * 100%))`
    }),
    'text-v4': (color) => ({
      '--tw-text-opacity': '1',
      'color': `color-mix(in oklab, ${color}, transparent calc(100% - var(--tw-text-opacity) * 100%))`
    }),
    'border-v4': (color) => ({
      '--tw-border-opacity': '1',
      'border-color': `color-mix(in oklab, ${color}, transparent calc(100% - var(--tw-border-opacity) * 100%))`
    }),
    'outline-v4': (color) => ({
      '--tw-outline-opacity': '1',
      'outline-color': `color-mix(in oklab, ${color}, transparent calc(100% - var(--tw-outline-opacity) * 100%))`
    })
  }, {
    values: theme('colors'),
    type: 'color'
  })

  addUtilities({
    '.container-v4': {
      'container-type': 'inline-size',
      'width': '100%'
    },
    '.container-normal': { 'container-type': 'normal' },
    '.container-size': { 'container-type': 'size' },
    '.container-inline-size': { 'container-type': 'inline-size' },
    '.container-block-size': { 'container-type': 'block-size' },
    '.container-none': { 'container-type': 'none' },
    '.cqw': { 'width': '100cqw' },
    '.cqh': { 'height': '100cqh' },
    '.cqi': { 'width': '100cqi' },
    '.cqb': { 'height': '100cqb' },
    '.cqmin': { 'width': '100cqmin', 'height': '100cqmin' },
    '.cqmax': { 'width': '100cqmax', 'height': '100cqmax' }
  })

  Object.entries(containerSizes).forEach(([name, size]) => {
    addVariant(`@${name}`, `@container (min-width: ${size})`)
    addVariant(`@max-${name}`, `@container (max-width: ${size})`)
  })

  addUtilities({
    '.transform-3d': { 'transform-style': 'preserve-3d' },
    '.backface-hidden': { 'backface-visibility': 'hidden' },
    '.backface-visible': { 'backface-visibility': 'visible' },
    '.perspective-origin-center': { 'perspective-origin': 'center' },
    '.animate-on-scroll': { 
      'animation-timeline': 'scroll()',
      'animation-range': 'entry 0% cover 40%'
    },
    '.animate-on-view': {
      'animation-timeline': 'view()',
      'animation-range': 'cover 0% cover 50%'
    },
    '.text-balance': { 'text-wrap': 'balance' },
    '.text-pretty': { 'text-wrap': 'pretty' },
    '.hyphens-auto': { 'hyphens': 'auto' },
    '.hyphens-manual': { 'hyphens': 'manual' },
    '.hyphens-none': { 'hyphens': 'none' },
    '.field-sizing-content': { 'field-sizing': 'content' },
    '.field-sizing-fixed': { 'field-sizing': 'fixed' },
    '.input-no-spinner': {
      '&::-webkit-inner-spin-button, &::-webkit-outer-spin-button': { '-webkit-appearance': 'none' },
      '&[type="number"]': { '-moz-appearance': 'textfield' }
    },
    '.grid-cols-subgrid': { 'grid-template-columns': 'subgrid' },
    '.grid-rows-subgrid': { 'grid-template-rows': 'subgrid' },
    '.grid-subgrid': { 'grid-template-columns': 'subgrid', 'grid-template-rows': 'subgrid' },
    '.bg-conic': { 'background-image': 'conic-gradient(var(--tw-gradient-stops))' },
    '.bg-radial': { 'background-image': 'radial-gradient(var(--tw-gradient-stops))' },
    '.transition-all-smooth': {
      'transition-property': 'all',
      'transition-timing-function': 'cubic-bezier(0.4, 0, 0.2, 1)',
      'transition-duration': '300ms'
    },
    '.view-transition': { 'view-transition-name': 'auto' },
    '.anchor-center': {
      'position': 'absolute',
      'left': 'anchor(center)',
      'top': 'anchor(center)',
      'translate': '-50% -50%'
    },
    '.color-scheme-light': { 'color-scheme': 'light' },
    '.color-scheme-dark': { 'color-scheme': 'dark' },
    '.color-scheme-normal': { 'color-scheme': 'normal' }
  })

  matchUtilities({
    'rotate-x': (value) => ({ transform: `rotateX(${value})` }),
    'rotate-y': (value) => ({ transform: `rotateY(${value})` }),
    'rotate-z': (value) => ({ transform: `rotateZ(${value})` }),
    'perspective': (value) => ({ perspective: value }),
    'translate-z': (value) => ({ transform: `translateZ(${value})` }),
    'scale-z': (value) => ({ transform: `scaleZ(${value})` }),
    'perspective-origin': (value) => ({ 'perspective-origin': value }),
    'font-stretch': (value) => ({ 'font-stretch': value }),
    'animation-range': (value) => ({ 'animation-range': value }),
    'animation-timeline': (value) => ({ 'animation-timeline': value })
  }, {
    values: { 
      ...theme('spacing'),
      ...theme('rotate')
    }
  })

  matchUtilities({
    'bg-linear': (value) => ({
      'background-image': `linear-gradient(${value}, var(--tw-gradient-stops))`
    })
  }, {
    values: {
      'to-t': 'to top',
      'to-tr': 'to top right',
      'to-r': 'to right',
      'to-br': 'to bottom right',
      'to-b': 'to bottom',
      'to-bl': 'to bottom left',
      'to-l': 'to left',
      'to-tl': 'to top left',
      '0': '0deg',
      '45': '45deg',
      '90': '90deg',
      '135': '135deg',
      '180': '180deg',
      '225': '225deg',
      '270': '270deg',
      '315': '315deg'
    }
  })

  matchUtilities({
    'inset-shadow': (value) => ({
      '--tw-inset-shadow': `inset 0 0 0 ${value} var(--tw-inset-shadow-color, currentColor)`,
      'box-shadow': 'var(--tw-inset-shadow), var(--tw-shadow, 0 0 #0000)'
    }),
    'inset-ring': (value) => ({
      '--tw-inset-ring-width': value,
      '--tw-inset-shadow': `inset 0 0 0 var(--tw-inset-ring-width) var(--tw-inset-ring-color, currentColor)`,
      'box-shadow': 'var(--tw-inset-shadow), var(--tw-shadow, 0 0 #0000)'
    })
  }, {
    values: theme('spacing')
  })

  matchUtilities({
    'grid-cols-v4': (value) => ({
      'grid-template-columns': `repeat(${value}, minmax(0, 1fr))`
    }),
    'grid-rows-v4': (value) => ({
      'grid-template-rows': `repeat(${value}, minmax(0, 1fr))`
    })
  }, {
    values: (() => {
      const gridValues: Record<number, number> = {}
      for (let i = 1; i <= 24; i++) {
        gridValues[i] = i
      }
      return gridValues
    })()
  })

  const v4Variants = {
    'starting': '@starting-style',
    'open': '&[open]',
    'closed': '&:not([open])',
    'inert': '&[inert]',
    'popover-open': '&:popover-open',
    'not-hover': '&:not(:hover)',
    'not-active': '&:not(:active)',
    'not-focus': '&:not(:focus)',
    'not-focus-visible': '&:not(:focus-visible)',
    'not-disabled': '&:not(:disabled)',
    'not-checked': '&:not(:checked)',
    'not-required': '&:not(:required)',
    'not-read-only': '&:not(:read-only)',
    'has-checked': '&:has(:checked)',
    'has-disabled': '&:has(:disabled)',
    'has-focus': '&:has(:focus)',
    'has-focus-visible': '&:has(:focus-visible)',
    'has-hover': '&:has(:hover)',
    'has-active': '&:has(:active)',
    'has-invalid': '&:has(:invalid)',
    'has-valid': '&:has(:valid)',
    'has-empty': '&:has(:empty)',
    'has-not-empty': '&:has(:not(:empty))',
    'forced-colors': '@media (forced-colors: active)',
    'reduced-motion': '@media (prefers-reduced-motion: reduce)',
    'more-motion': '@media (prefers-reduced-motion: no-preference)',
    'contrast-more': '@media (prefers-contrast: more)',
    'contrast-less': '@media (prefers-contrast: less)',
    'orientation-portrait': '@media (orientation: portrait)',
    'orientation-landscape': '@media (orientation: landscape)'
  }

  Object.entries(v4Variants).forEach(([name, selector]) => {
    addVariant(name, selector)
  })

  addVariant('not', (({ args }: { args: any }) => `&:not(${args})`) as any)
  addVariant('not-supports', (({ args }: { args: any }) => `@supports not (${args})`) as any)

  for (let i = 1; i <= 20; i++) {
    addVariant(`nth-${i}`, `&:nth-child(${i})`)
    addVariant(`nth-last-${i}`, `&:nth-last-child(${i})`)
  }

  addVariant('in', (({ args }: { args: any }) => `:has(> ${args}) &`) as any)

  addVariant('descendant', '& *')

  matchUtilities({
    '@min': (value) => ({ '@container': `(min-width: ${value})` }),
    '@max': (value) => ({ '@container': `(max-width: ${value})` })
  }, {
    values: { ...v4Spacing, ...viewportUnits }
  })

})
