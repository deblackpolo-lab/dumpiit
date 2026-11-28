## Verdict

Scoring-only pass against the three material findings in `finish-review.md`, using the fresh saved graph and actual playback17–19. All three new captures are valid and show their named recovery results. Verified native SHA-256 `9854746378A191A6B74A5EA21807DEAC86749802FD29CDB91CFEDB47E0AF243F` and saved.json SHA-256 `66D4F7B23F9B5EE1D5AF10BB3B917C5C43A1B9339086868877B8FD5B7B6D9BD0`.

1. **Resolved — inert Return to dispatch6183.** The saved node now has an onClick authorisation guard, returning an authorised operator to Dispatch167 and an unauthorised operator to sign-in171. Playback19 visibly shows Dispatch with Adjoa still checked and Yaw Owusu retained; the unavailable vehicle remains unselected.
2. **Resolved — retry erased search/filter5470.** The saved Try again action navigates through the authorisation guard without rewriting query/filter state. Playback17 visibly retains “Adjoa Asare” and “Unassigned”, with the matching confirmed/paid/unassigned Adjoa row.
3. **Resolved — Clear filters5460 left stale labels.** The saved action now resets both displayed labels to “All bookings” and “Search name or reference”, then clears the underlying query/filter before permitted navigation. Playback18 visibly shows those cleared labels and all six fixture rows. The saved-native checks include the explicit label assertion and report17/17 passing.

No regression introduced by this focused recovery batch was observed in the scored evidence. This pass did not reopen the broad design audit or perform runtime tests.

## Remaining

Clear for the three scored fixes. **Ship covers these scored fixes only.** The prior valid19-PNG visual review remains the presentation baseline; this verdict grants no owner visual approval, browser/screen-reader certification or real integration acceptance. A07 onward, frontends and providers remain held.

disposition: ship
