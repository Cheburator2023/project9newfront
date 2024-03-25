import React, { useState, useContext } from 'react';

import formMapping from './formMapping';

import query from './query';

import { withFetch } from '../../../shared/FetchProvider';
import ModalForm from '../../../shared/Form/ModalForm';

import { UserContext } from '../../AppLayout/Layout/UserContext';

const EditCoefficientM = ({ open, handleClose, data, graphql, handleSuccessEdit }) => {
  const user = useContext(UserContext);
  const [uploading, setUploading] = useState(false);

  const handleSubmit = async (values, action) => {
    setUploading(true);
    action.setStatus('loading');

    try {
      const { given_name, family_name } = user;
      const coefficientM = String(values.coefficientM).replace(/,/, '.');

      const vars = {
        author: `${given_name} ${family_name}`,
        value: +parseFloat(coefficientM).toFixed(4),
      };

      const { newMCoefficient } = await graphql({ query, vars });

      if (newMCoefficient) {
        action.setStatus('complete');
        handleSuccessEdit();
      }
    } catch (e) {
      console.log(e);
      action.setStatus('error');
    } finally {
      setUploading(false);
    }
  };

  const toProps = {
    ...formMapping(data),
    handleSubmit,
    handleClose,
    open,
    disable: uploading,
  };

  return <ModalForm {...toProps} />;
};

export default withFetch((props) => props.open && <EditCoefficientM {...props} />);
