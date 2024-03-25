import React from 'react';
import { Link } from 'react-router-dom';

export default (props) => (
  <Link
    {...props}
    style={{
      textDecoration: 'none',
      color: '#000000',
    }}
  />
);
