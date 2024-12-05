import React from 'react';

import Select from 'react-select';
import makeAnimated from 'react-select/animated';

const animatedComponents = makeAnimated();

const AnimatedMulti = () => {
  return (
    <Select closeMenuOnSelect={false} components={animatedComponents} isMulti />
  );
};

export default AnimatedMulti;
