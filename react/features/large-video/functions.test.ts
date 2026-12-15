import { beforeEach, describe, expect, it, vi } from 'vitest';

import { IReduxState } from '../app/types';

import { getLargeVideoParticipant } from './functions';

const mocks = vi.hoisted(() => ({
    getParticipantById: vi.fn()
}));

vi.mock('../base/participants/functions', () => ({
    getParticipantById: mocks.getParticipantById
}));

describe('Large Video Functions Unit Tests', () => {
    beforeEach(() => {
        vi.clearAllMocks();
    });

    it('getLargeVideoParticipant delegates to getParticipantById with participantId or empty string', () => {
        const stateWithId = {
            'features/large-video': {
                participantId: 'p2'
            }
        } as unknown as IReduxState;
        const participant = { id: 'p2', name: 'Alice' };

        mocks.getParticipantById.mockReturnValueOnce(participant);
        expect(getLargeVideoParticipant(stateWithId)).toBe(participant);
        expect(mocks.getParticipantById).toHaveBeenCalledWith(stateWithId, 'p2');

        const stateWithoutId = {
            'features/large-video': {}
        } as unknown as IReduxState;

        mocks.getParticipantById.mockReturnValueOnce(undefined);
        expect(getLargeVideoParticipant(stateWithoutId)).toBeUndefined();
        expect(mocks.getParticipantById).toHaveBeenCalledWith(stateWithoutId, '');
    });
});
