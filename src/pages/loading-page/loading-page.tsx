import { Circles } from 'react-loader-spinner';
import { CSSProperties } from 'react';

const SPINNER_HEIGHT = 150;
const SPINNER_WIDTH = 150;
const SPINNER_COLOR = '#85CED1';

const override: CSSProperties = {
  flexWrap: 'wrap',
  alignContent: 'center',
  justifyContent: 'center',
  width: '100vw',
  height: '100vh'
};


export default function LoadingPage(): JSX.Element {
  return (
    <Circles
      height={SPINNER_HEIGHT}
      width={SPINNER_WIDTH}
      color={SPINNER_COLOR}
      wrapperStyle={override}
    />
  );
}
