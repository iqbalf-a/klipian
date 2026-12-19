import React,{useLayoutEffect,useRef} from 'react';
import {useCurrentFrame} from 'remotion';
import type {StoryT} from '../../src/schema.ts';
import data from './story.json';
import {paint} from './world.ts';
export const story=data as unknown as StoryT;
export const Video:React.FC<{story:StoryT;layoutDebug?:boolean}>=()=>{
 const frame=useCurrentFrame(),ref=useRef<HTMLCanvasElement>(null);
 useLayoutEffect(()=>{paint(ref.current!.getContext('2d')!,frame/30)},[frame]);
 return <canvas ref={ref} width={1080} height={1920}/>;
};
