import os
import sys

dir_path = os.path.dirname(os.path.realpath(__file__))
file = sys.argv[1] if len(sys.argv) > 1 else 'input.txt'

with open(os.path.join(dir_path, file)) as f:
    lines = f.read().rstrip('\n').split('\n')


def part1(lines):
    return 0


def part2(lines):
    return 0


print('part1:', part1(lines))
print('part2:', part2(lines))
