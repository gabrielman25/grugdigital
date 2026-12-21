-- The code of the hour. The website has the same formula (skins/unlock/index.html, codeFor): change both together,
-- then run `python3 build.py`, which checks them against each other.
-- It is worked out from the UTC hour and nothing else, so the game and the site agree without talking to each other.
local SkinCode = {}

local LETTERS = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789" -- no I, O, 0 or 1
local SALT = "grug-skin-test-1"
local PRIME = 16777213

function SkinCode.hourOf(unix)
	return math.floor(unix / 3600)
end

function SkinCode.forHour(hour)
	local x = hour % PRIME
	for i = 1, #SALT do
		x = (x * x + string.byte(SALT, i) * 7919 + hour % 8191 + i) % PRIME
	end
	local code = ""
	for i = 1, 6 do
		for _ = 1, 3 do
			x = (x * x + 48271 * i + hour % 8191 + 1) % PRIME
		end
		local n = math.floor(x * 32 / PRIME) + 1
		code = code .. string.sub(LETTERS, n, n)
	end
	return code
end

return SkinCode
