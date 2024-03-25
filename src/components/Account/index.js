import { Grid, Chip } from '@material-ui/core';
import React, { useContext } from 'react';

import Card from '../../shared/View/Card';
import SimpleList from '../../shared/View/SimpleList';

import { UserContext } from '../AppLayout/Layout/UserContext';

const data = ['family_name', 'given_name', 'email', 'groups', 'roles', 'session'];

const Home = () => {
  const user = useContext(UserContext);

  return (
    <Grid container spacing={2}>
      <Grid item sm={12} md={12} xs={12}>
        <Card header="Профиль">
          <div style={{ padding: 16 }}>
            <SimpleList
              name="user"
              data={data.map((d) => ({
                label: d,
                value: Array.isArray(user[d])
                  ? user[d].map((item) => <Chip key={item} label={item} style={{ margin: '1px 2px' }} />)
                  : user[d],
              }))}
            />
          </div>
        </Card>
      </Grid>
    </Grid>
  );
};

export default Home;
