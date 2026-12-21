// Registers the story selected by the VIDEO env var (GitHub workflow sets it). Each story folder has a Film.tsx.
import {Composition} from 'remotion';
import {Video, TOTAL} from '@story/Film';
export const Root = () => (<>
  <Composition id="Video" component={Video} durationInFrames={TOTAL} fps={30} width={3840} height={2160} />
  <Composition id="Preview" component={Video} durationInFrames={TOTAL} fps={30} width={960} height={540} />
</>);
