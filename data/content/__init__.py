"""Aggregated multilingual learning content.

Each ``<lang>.py`` module exposes ``LANG_CODE`` plus ``VOCABULARY``,
``GRAMMAR``, ``SHADOWING`` and ``LISTENING`` lists.  They are merged here into
dictionaries keyed by language code for the seeder.
"""
from . import en, ja, ko, zh, es, fr

_MODULES = [en, ja, ko, zh, es, fr]

VOCABULARY = {m.LANG_CODE: m.VOCABULARY for m in _MODULES}
GRAMMAR = {m.LANG_CODE: m.GRAMMAR for m in _MODULES}
SHADOWING = {m.LANG_CODE: m.SHADOWING for m in _MODULES}
LISTENING = {m.LANG_CODE: m.LISTENING for m in _MODULES}

__all__ = ["VOCABULARY", "GRAMMAR", "SHADOWING", "LISTENING"]
