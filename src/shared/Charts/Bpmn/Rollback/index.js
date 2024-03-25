import { IconButton } from '@material-ui/core';
import { ZoomIn, ZoomOut, ZoomOutMap } from '@material-ui/icons';
import BpmnJS from 'bpmn-js/dist/bpmn-navigated-viewer.development';
import { useState, useEffect } from 'react';

import './viewer.css';
import useStyles from './styles';

export default (props) => {
  const { diagram, handleChange, activity, setOpen, bpmnId = 'bpmn' } = props;
  const classes = useStyles();
  const [viewer, setViewer] = useState(null);

  const is_active_flg = !props.endTime;

  useEffect(() => {
    setViewer(new BpmnJS());
  }, []);

  if (viewer) {
    viewer.detach();
    viewer.attachTo(`#${bpmnId}`);
    viewer.importXML(diagram).then(() => {
      const canvas = viewer.get('canvas');
      canvas.zoom('fit-viewport', true);
      const eventBus = viewer.get('eventBus');
      eventBus.on('element.click', (e) => {
        const { id, businessObject } = e.element;
        let activityElement = activity.find((item) => item.activityId === id);

        if (!activityElement && !is_active_flg) {
          activityElement = {};
          activityElement.activityId = id;
          activityElement.processInstanceId = activity[0].processInstanceId;
          activityElement.calledProcessInstanceId = null;
          activityElement.endTime = '0.1';
          activityElement.id = id;
          activityElement.activityName = businessObject.name;
        }

        if (!activityElement) {
          alert('Можно откатываться только назад по процессу');
          return;
        }
        if (activityElement.activityType === 'callActivity') handleChange(activityElement);
        else if (activityElement.activityType === 'userTask') setOpen(activityElement);
      });

      activity
        .filter((curr) => curr.endTime)
        .reduce((prev, curr) => {
          if (curr.activityType === 'subProcess') return prev;
          canvas.addMarker(curr.activityId, 'bpmn-complete');
          return prev;
        }, null);

      activity
        .filter((curr) => !curr.endTime)
        .reduce((prev, curr) => {
          if (curr.activityType === 'subProcess') return prev;
          canvas.addMarker(curr.activityId, 'bpmn-active');
          return prev;
        }, null);
    });
  }

  const handleZoom = (val) => () => {
    try {
      if (viewer) {
        const canvas = viewer.get('canvas');
        if (val > 0) return canvas.zoom(canvas._cachedViewbox.scale + 0.25, true);
        if (val < 0) return canvas.zoom(canvas._cachedViewbox.scale - 0.25, true);
        return canvas.zoom('fit-viewport', true);
      }
    } catch (e) {}
  };

  return (
    <div className={classes.root}>
      <div id={bpmnId} className={classes.bpmn} />
      <div className={classes.buttons}>
        <IconButton id="bpmn-zoom-in" size="medium" className={classes.btn} onClick={handleZoom(1)}>
          <ZoomIn />
        </IconButton>
        <IconButton id="bpmn-zoom-fit" size="medium" className={classes.btn} onClick={handleZoom(0)}>
          <ZoomOutMap />
        </IconButton>
        <IconButton id="bpmn-zoom-out" size="medium" className={classes.btn} onClick={handleZoom(-1)}>
          <ZoomOut />
        </IconButton>
      </div>
    </div>
  );
};
