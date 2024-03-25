import { alpha, makeStyles } from '@material-ui/core/styles';

export default makeStyles((theme) => ({
  root: {
    display: 'flex',
    flexWrap: 'wrap',
    justifyContent: 'space-around',
    overflow: 'hidden',
    alignItems: 'stretch',
    // Promote the list into his own layer on Chrome. This cost memory but helps keeping high FPS.
    transform: 'translateZ(0)',
    width: '100%',
  },
  gridList: {
    flexWrap: 'nowrap',
    // Promote the list into his own layer on Chrome. This cost memory but helps keeping high FPS.
    transform: 'translateZ(0)',
    width: '100%',
  },
  item: {},
  itemFirst: {
    position: 'sticky',
    left: 0,
    zIndex: 2,
    '& .MuiImageListItem-item': {
      boxShadow: '4px 0px 5px -5px rgb(34 60 80 / 60%)',
    },
  },
  targetContent: {
    position: 'relative',
  },
  title: {
    background: theme.palette.grey[300],
    padding: theme.spacing(1),
    top: 0,
  },
  progress: {
    position: 'absolute',
    zIndex: 1,
    left: 0,
    right: 0,
    top: 0,
    bottom: 0,
    margin: 'auto',
    width: '100%',
    height: '100%',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    background: alpha('#FFF', 0.5),
  },
  high: {
    background: alpha('#FF8A65', 0.25),
  },
  highBar: {
    background: '#FF8A65',
  },
  medium: {
    background: alpha('#FFD54F', 0.25),
  },
  mediumBar: {
    background: '#FFD54F',
  },
  low: {
    background: alpha('#81C784', 0.25),
  },
  lowBar: {
    background: '#81C784',
  },
}));
