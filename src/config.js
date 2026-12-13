'use strict'

/**
 * JR settings that are the same for everyone. None of these are secret.
 */
module.exports = {
  // Discord sign-in (JR is for members of the JR Discord server).
  // Leave clientId empty to turn the check off while developing.
  discord: {
    clientId: '1561120591308918874',
    guildId: '1553869410459062354',
    requiredRoleId: '1561178418882674708',
    invite: 'https://discord.gg/cPEkEnBNVX'
  },

  github: { owner: 'Rante-aj', repo: 'JRR' },

  // Packets plugins may send to the server each second, by default.
  packetsPerSecond: 20
}
