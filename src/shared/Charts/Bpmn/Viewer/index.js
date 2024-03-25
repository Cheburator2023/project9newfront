import { IconButton } from '@material-ui/core';
import { ZoomIn, ZoomOut, ZoomOutMap } from '@material-ui/icons';
import BpmnJS from 'bpmn-js/dist/bpmn-navigated-viewer.development';
import { useEffect, useState } from 'react';

import './viewer.css';
import useStyles from './styles';

export default (props) => {
  const { diagram, handleChange, activity, setOpen, bpmnId = 'bpmn' } = props;
  const classes = useStyles();
  const [viewer, setViewer] = useState(null);

  const handleTask = (item) => setOpen(item);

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
      eventBus.off('element.click');
      eventBus.on('element.click', (e) => {
        const { id } = e.element;
        const activityElement = activity.find((item) => item.activityId === id);
        if (!activityElement) return;
        if (activityElement.activityType === 'userTask') handleTask(activityElement);
        if (activityElement.activityType === 'callActivity')
          handleChange({
            id: activityElement.calledProcessInstanceId,
            name: activityElement.activityName,
          });
      });

      activity
        .filter((curr) => curr.endTime)
        .reduce((prev, curr) => {
          if (curr.activityType === 'subProcess') return prev;
          try {
            canvas.addMarker(curr.activityId, 'bpmn-complete');
          } catch (e) {}
          return prev;
        }, null);

      activity
        .filter((curr) => !curr.endTime)
        .reduce((prev, curr) => {
          if (curr.activityType === 'subProcess') return prev;
          try {
            canvas.addMarker(curr.activityId, 'bpmn-active');
          } catch (e) {}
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
