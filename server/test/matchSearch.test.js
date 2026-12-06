import test from 'node:test';
import assert from 'node:assert/strict';
import {
  getMockFallbackMatches,
  matchMatchesQuery
} from '../src/services/cricketApi.service.js';

test('country searches match teams, not competitions containing that country name', () => {
  const softballLeagueMatch = {
    name: 'Delhi Dare Strikers vs Himachal Titans, Indian Softball Cricket League',
    teams: [{ name: 'Delhi Dare Strikers' }, { name: 'Himachal Titans' }]
  };
  const indiaWomenMatch = {
    name: 'India Women U19 vs England Women U19',
    teams: [{ name: 'India Women U19' }, { name: 'England Women U19' }]
  };

  assert.equal(matchMatchesQuery(softballLeagueMatch, 'India'), false);
  assert.equal(matchMatchesQuery(indiaWomenMatch, 'India'), true);
});

test('franchise searches do not match every fixture in the same league', () => {
  const otherIplMatch = {
    name: 'Mumbai Indians vs Royal Challengers Bengaluru, IPL',
    teams: [
      { name: 'Mumbai Indians', shortName: 'MI' },
      { name: 'Royal Challengers Bengaluru', shortName: 'RCB' }
    ]
  };
  const cskMatch = {
    name: 'Chennai Super Kings vs Mumbai Indians, IPL',
    teams: [
      { name: 'Chennai Super Kings', shortName: 'CSK' },
      { name: 'Mumbai Indians', shortName: 'MI' }
    ]
  };

  assert.equal(matchMatchesQuery(otherIplMatch, 'CSK'), false);
  assert.equal(matchMatchesQuery(cskMatch, 'CSK'), true);
  assert.equal(matchMatchesQuery(otherIplMatch, 'IPL'), true);
});

test('full franchise names only return fixtures involving that franchise', () => {
  const sunrisersMatch = {
    name: 'Sunrisers Hyderabad vs Kolkata Knight Riders, IPL',
    teams: [
      { name: 'Sunrisers Hyderabad', shortName: 'SRH' },
      { name: 'Kolkata Knight Riders', shortName: 'KKR' }
    ]
  };
  const otherIplMatch = {
    name: 'Chennai Super Kings vs Mumbai Indians, IPL',
    teams: [
      { name: 'Chennai Super Kings', shortName: 'CSK' },
      { name: 'Mumbai Indians', shortName: 'MI' }
    ]
  };

  assert.equal(matchMatchesQuery(sunrisersMatch, 'Sunrisers Hyderabad'), true);
  assert.equal(matchMatchesQuery(sunrisersMatch, 'SRH'), true);
  assert.equal(matchMatchesQuery(otherIplMatch, 'Sunrisers Hyderabad'), false);
});

test('format searches match the format rather than matching unrelated series aliases', () => {
  assert.equal(matchMatchesQuery({
    name: 'India vs Australia, 1st ODI',
    matchType: 'odi',
    teams: [{ name: 'India' }, { name: 'Australia' }]
  }, 'T20'), false);
});

test('mock fixtures are not returned when CricketData is configured but yields no matches', () => {
  assert.deepEqual(getMockFallbackMatches('India', false), []);

  const demoMatches = getMockFallbackMatches('India', true);
  assert.ok(demoMatches.length > 0);
  assert.ok(demoMatches.every((match) =>
    match.teams.some((team) => team.name.toLowerCase().includes('india'))
  ));
});
