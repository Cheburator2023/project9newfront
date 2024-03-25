import React, { useState } from 'react';

import { Date } from './Date';
import { Dropdown } from './Dropdown';
import { EditForm } from './EditForm';
import { Text } from './Text';
import { User } from './User';

export function EditAttr({ data, editable, editArtefact, instId }) {
  const [edited, setEdited] = useState({});

  return (
    <div>
      {data.map(({ required, ...item }) => {
        const editProps = {
          required,
          edited,
          setEdited,
          instId,
          editArtefact,
        };

        switch (item.type) {
          case 'text':
            return (
              <Text
                id={item.attr_id}
                label={item.label}
                editable={editable}
                edited={edited}
                setEdited={setEdited}
                value={item.value}
              >
                <EditForm
                  {...editProps}
                  field={{
                    inputProps: {
                      type: 'text',
                      label: 'Задать значение',
                    },
                  }}
                />
              </Text>
            );
          case 'date':
            return (
              <Date
                id={item.attr_id}
                label={item.label}
                editable={editable}
                edited={edited}
                setEdited={setEdited}
                value={item.value}
              >
                <EditForm
                  {...editProps}
                  field={{
                    inputProps: {
                      type: 'date',
                      label: 'Выбрать значение',
                      minDateOff: true,
                    },
                    container: {
                      half: false,
                      disableMargin: true,
                    },
                  }}
                />
              </Date>
            );

          case 'user':
            return (
              <User
                id={item.attr_id}
                label={item.label}
                editable={editable}
                edited={edited}
                setEdited={setEdited}
                value={item.value}
              >
                <EditForm
                  {...editProps}
                  field={{
                    inputProps: {
                      type: 'user',
                      label: 'Задать значение',
                      value: '',
                    },
                    defaultValue: '',
                    container: {
                      half: false,
                      disableMargin: true,
                    },
                  }}
                />
              </User>
            );
          case 'dropdown':
            return (
              <Dropdown
                id={item.attr_id}
                label={item.label}
                editable={editable}
                edited={edited}
                setEdited={setEdited}
                value={item.value}
              >
                <EditForm
                  {...editProps}
                  field={{
                    inputProps: {
                      type: 'dropdown',
                      label: 'Выбрать значение',
                    },
                  }}
                />
              </Dropdown>
            );
          default:
            return null;
        }
      })}
    </div>
  );
}
