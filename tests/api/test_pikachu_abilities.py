"""Scenario: Pikachu has two abilities. Each Ability has a name with an associated url with
expanded info on the ability, is hidden or not and it has an associated slot. One of its
abilities is shared amongst more Pokemon than the other."""
import re

import pytest

pytestmark = [pytest.mark.requirements, pytest.mark.api]

ABILITY_URL = re.compile(r"^https://pokeapi\.co/api/v2/ability/\d+/$")


def test_pikachu_has_two_abilities(pikachu):
    assert len(pikachu["abilities"]) == 2


def test_each_ability_has_name_url_hidden_flag_and_slot(pikachu):
    for entry in pikachu["abilities"]:
        assert isinstance(entry["ability"]["name"], str) and entry["ability"]["name"]
        assert ABILITY_URL.match(entry["ability"]["url"]), entry["ability"]["url"]
        assert isinstance(entry["is_hidden"], bool)
        assert isinstance(entry["slot"], int) and entry["slot"] > 0


def test_each_ability_has_its_own_slot(pikachu):
    slots = [entry["slot"] for entry in pikachu["abilities"]]
    assert len(set(slots)) == len(slots), slots


def test_ability_url_returns_expanded_info_of_that_ability(pikachu, pikachu_ability_details):
    for entry, details in zip(pikachu["abilities"], pikachu_ability_details):
        assert details["name"] == entry["ability"]["name"]
        assert details["effect_entries"], f"{details['name']} has no effect description"
        holders = [p["pokemon"]["name"] for p in details["pokemon"]]
        assert "pikachu" in holders


def test_one_ability_is_shared_by_more_pokemon_than_the_other(pikachu_ability_details):
    holders = {details["name"]: len(details["pokemon"]) for details in pikachu_ability_details}
    # Counts change as PokeAPI grows, so compare them instead of asserting fixed numbers.
    assert len(set(holders.values())) == 2, f"Both abilities have the same number of Pokemon: {holders}"
