const Discord = require('discord.js');

module.exports = {
  name: "interactionCreate",
  once: false,
  async execute(client, interaction) {
    if (interaction.isButton()) {
      let rolid;

      switch (interaction.customId) {
        case "dh":
          rolid = "1242424403082481715";
          break;
        default:
          return; // No hace nada si el customId no coincide con ninguno de los casos
      }

      const role = interaction.guild.roles.cache.get(rolid);

      if (!role) {
        return interaction.reply({ content: `El rol con ID ${rolid} no existe.`, ephemeral: true });
      }

      try {
        if (!interaction.member.roles.cache.has(rolid)) {
          await interaction.member.roles.add(rolid);
          interaction.reply({ embeds: [new Discord.EmbedBuilder().setDescription(`:hugging: Acabas de adentrarte en el mundo de **DISCORD HUNTER**.\n\nRecuerda ser cuidadoso con lo que haces; hay muchos monstruos salvajes y feroces que no dudarán en atacarte...\n\nSe te ha habilitado el canal <#1242423608861528177> para que puedas jugar y escribe en el: !dh.ayuda.`).setColor(`#9262FF`).setFooter({ text: 'Creado por fjfh'})], ephemeral: true})
        } else {
          await interaction.member.roles.remove(rolid);
          interaction.reply({ embeds: [new Discord.EmbedBuilder().setDescription(`:wastebasket: **TU AVENTURA HA TERMINADO**\n\nEspero verte pronto de regreso, en los mundos de Discord Hunter.`).setColor(`#9262FF`).setFooter({ text: 'Creado por fjfh'})], ephemeral: true })
        }
      } catch (error) {
        console.error('Error al modificar el rol:', error);
        interaction.reply({ content: 'Hubo un error al modificar tu rol. Por favor, contacta a un administrador.', ephemeral: true });
      }
    }
  }
};
