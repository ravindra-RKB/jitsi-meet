import { Reducer } from 'redux';
import { describe, expect, it } from 'vitest';

import { IReduxState } from '../app/types';
import { PARTICIPANT_ID_CHANGED } from '../base/participants/actionTypes';
import ReducerRegistry from '../base/redux/ReducerRegistry';

import {
    SELECT_LARGE_VIDEO_PARTICIPANT,
    SET_LARGE_VIDEO_DIMENSIONS,
    SET_SEE_WHAT_IS_BEING_SHARED,
    UPDATE_KNOWN_LARGE_VIDEO_RESOLUTION
} from './actionTypes';
import './reducer';

type ILargeVideoState = IReduxState['features/large-video'];

describe('Large Video Reducer Unit Tests', () => {
    const reducer: Reducer<ILargeVideoState> = ReducerRegistry._elements['features/large-video'];

    it('is registered in ReducerRegistry', () => {
        expect(reducer).toBeDefined();
    });

    it('returns default state and ignores unknown actions', () => {
        const initial = reducer(undefined, { type: 'UNKNOWN_ACTION' });

        expect(initial).toEqual({});
        expect(reducer(Object.freeze(initial), { type: 'UNKNOWN_ACTION' })).toBe(initial);
    });

    it('handles PARTICIPANT_ID_CHANGED only when participantId matches oldValue', () => {
        const matchingState: ILargeVideoState = Object.freeze({ participantId: 'local' });
        const updated = reducer(matchingState, {
            type: PARTICIPANT_ID_CHANGED,
            newValue: 'p1',
            oldValue: 'local'
        });

        expect(updated).toEqual({ participantId: 'p1' });

        const nonMatchingState: ILargeVideoState = Object.freeze({ participantId: 'p2' });
        const unchanged = reducer(nonMatchingState, {
            type: PARTICIPANT_ID_CHANGED,
            newValue: 'p1',
            oldValue: 'local'
        });

        expect(unchanged).toBe(nonMatchingState);
    });

    it('handles SELECT_LARGE_VIDEO_PARTICIPANT', () => {
        const state = reducer(Object.freeze({}), {
            type: SELECT_LARGE_VIDEO_PARTICIPANT,
            participantId: 'p2'
        });

        expect(state).toEqual({ participantId: 'p2' });
    });

    it('handles SET_LARGE_VIDEO_DIMENSIONS', () => {
        const state = reducer(Object.freeze({}), {
            type: SET_LARGE_VIDEO_DIMENSIONS,
            height: 720,
            width: 1280
        });

        expect(state).toEqual({ height: 720, width: 1280 });
    });

    it('handles UPDATE_KNOWN_LARGE_VIDEO_RESOLUTION', () => {
        const state = reducer(Object.freeze({}), {
            type: UPDATE_KNOWN_LARGE_VIDEO_RESOLUTION,
            resolution: 1080
        });

        expect(state).toEqual({ resolution: 1080 });
    });

    it('handles SET_SEE_WHAT_IS_BEING_SHARED', () => {
        const state = reducer(Object.freeze({}), {
            type: SET_SEE_WHAT_IS_BEING_SHARED,
            seeWhatIsBeingShared: true
        });

        expect(state).toEqual({ seeWhatIsBeingShared: true });
    });
});
