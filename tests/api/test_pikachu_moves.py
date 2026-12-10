"""Scenario: Pikachu has over a 100 moves. Pikachu shares more than 10 moves with Electabuzz."""
import pytest

pytestmark = [pytest.mark.requirements, pytest.mark.api]


def move_names(pokemon: dict) -> set:
    return {entry["move"]["name"] for entry in pokemon["moves"]}


def test_pikachu_has_over_100_moves(pikachu):
    assert len(pikachu["moves"]) > 100


def test_pikachu_shares_more_than_10_moves_with_electabuzz(pikachu, electabuzz):
    shared = move_names(pikachu) & move_names(electabuzz)
    assert len(shared) > 10, f"Only {len(shared)} shared moves: {sorted(shared)}"
