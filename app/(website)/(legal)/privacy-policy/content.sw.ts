import type { PolicyDoc } from './types';

export const sw: PolicyDoc = {
  title: 'Sera ya Faragha',
  effective: 'Tarehe ya kuanza kutumika: 30 Novemba 2026',
  intro:
    'Sera hii inaeleza data binafsi ambayo Receipters Technologies Limited hukusanya, sababu za kuikusanya, tunayeshiriki naye, muda tunaoihifadhi na haki ulizo nazo chini ya Sheria ya Ulinzi wa Data, 2019 ya Kenya.',
  sections: [
    {
      id: 'who',
      title: '1. Sisi ni nani',
      blocks: [
        {
          p: 'Receipters Technologies Limited ("Receipters", "sisi") ni kampuni ya Kenya iliyoko Kifaru Building, Ofisi 12, Mombasa Road, Nairobi. Tunatengeneza bidhaa za risiti za kidijitali, mifumo ya mauzo (POS) na malipo: Receipters App, BodaPOS, LinearPOS, ChomaPOS, ChomaPOS Plus, NairoPOS, FursaPay na ShahidiBox.',
        },
        {
          p: 'Sisi ni mdhibiti wa data (data controller) kwa data binafsi ya watumiaji, wateja, wafanyakazi na watu tunaowasiliana nao. Mfanyabiashara anapotumia bidhaa zetu kutoa risiti au kuendesha mauzo yake, yeye ndiye huamua jinsi data ya wateja na wafanyakazi wake inavyotumika, nasi tunaichakata kwa niaba yake kama mchakataji wa data (data processor).',
        },
        { p: 'Afisa wetu wa Ulinzi wa Data ni Gordon Odira, anayepatikana kupitia godira@receipters.com.' },
        {
          p: 'StateProof, huduma yetu kwa wauzaji wa mtandaoni wa Marekani kwenye getstateproof.com, inaendeshwa na Receipters LLC nchini Marekani na ina tangazo lake la faragha.',
        },
      ],
    },
    {
      id: 'collect',
      title: '2. Data ya nani tunakusanya, na ipi',
      blocks: [
        { p: 'Tunakusanya data tunayohitaji tu kwa kila kundi la watu lililo hapa chini.' },
        {
          list: [
            'Watumiaji wa Receipters App: jina, barua pepe, nambari ya simu, maelezo ya akaunti na kuingia (nenosiri huhifadhiwa kwa njia ya hash pekee), risiti unazopokea au kuchanganua pamoja na bidhaa, kiasi, kodi, njia ya malipo na maelezo ya eTIMS, picha na PDF za risiti, uchambuzi wa matumizi, PIN yako ya KRA ukiiongeza, watu unaoshiriki nao risiti, mahali ulipo ukiruhusu tu, data ya kifaa na matumizi, na ujumbe wako kwa huduma kwa wateja.',
            'Wateja wa wafanyabiashara wanaopokea risiti ya kidijitali: nambari ya simu au barua pepe inayotumika kutuma risiti, jina lako ikiwa mfanyabiashara analirekodi, PIN yako ya KRA na jina la biashara ukiomba viwe kwenye risiti, ulichonunua na jinsi ulivyolipa, na kama risiti iliwasilishwa.',
            'Wamiliki wa biashara, wakurugenzi na watia saini walioidhinishwa: jina, nambari ya kitambulisho au pasipoti na nakala yake, tarehe ya kuzaliwa, uraia, mawasiliano, usajili wa biashara, PIN ya KRA na maelezo ya eTIMS, orodha ya wakurugenzi, leseni ya biashara, matawi, maelezo ya benki au M-Pesa ya malipo, rekodi za ankara, na historia ya akaunti na kuingia.',
            'Wafanyakazi wa wafanyabiashara wanaotumia mifumo yetu ya POS na dashibodi: jina, nambari ya mfanyakazi au mtumiaji, wadhifa na tawi, nambari ya simu au barua pepe ya kuingia, PIN au nenosiri (hash), na mauzo, marejesho, zamu na mabadiliko yaliyofanywa kwa akaunti yako.',
            'Walipaji na wapokeaji wa FursaPay: jina, nambari ya kitambulisho pale ukaguzi wa utambulisho unapohitaji, mawasiliano, maelezo ya pesa za simu au benki, aina ya kadi na tarakimu nne za mwisho (nambari kamili za kadi hubaki kwa mchakataji wa kadi), maelezo ya muamala, na rekodi za ulaghai na migogoro.',
            'Wageni wa tovuti na programu zetu: anwani ya IP, eneo la takriban kutoka kwa IP, maelezo ya kivinjari na kifaa, kurasa ulizotembelea, na chaguo zako za vidakuzi. Tazama Sera yetu ya Vidakuzi.',
            'Watu wanaowasiliana nasi, wanaoomba onyesho au wanaojiandikisha kwa jarida letu: jina, mawasiliano, wadhifa, jina la biashara, bidhaa unayoipenda, ujumbe wako, na majibu yetu.',
            'Waombaji kazi: mawasiliano, tarehe ya kuzaliwa, jinsia, nambari ya kitambulisho, CV, vyeti, historia ya kazi, wadhamini, matarajio ya mshahara, maelezo ya usaili, na cheti cha maadili mema kwa walioteuliwa.',
            'Wafanyakazi: utambulisho, mawasiliano, PIN ya KRA, maelezo ya NSSF, SHA na Ada ya Nyumba, mkataba, rekodi za utendaji, likizo na mahudhurio, mshahara na maelezo ya benki au M-Pesa, vyeti vya ugonjwa na rekodi za bima ya afya, hali ya ndoa, na kumbukumbu za kuingia kwenye mifumo.',
            'Jamaa wa karibu, wategemezi na wanufaika wa wafanyakazi: jina, uhusiano, mawasiliano, na kwa wategemezi walio kwenye bima ya afya au SHA, tarehe ya kuzaliwa, jinsia na nambari ya kitambulisho au cheti cha kuzaliwa.',
            'Wanafunzi wa mafunzo kazini, washauri na wakandarasi: utambulisho na mawasiliano, PIN ya KRA, CV na vyeti, mkataba, ankara, maelezo ya malipo na kodi ya zuio, na kumbukumbu za kuingia kwenye mifumo.',
            'Watu wa mawasiliano kwa wasambazaji na washirika: jina, wadhifa, kampuni, barua pepe na simu ya kazi, na kwa wasambazaji binafsi, PIN ya KRA, nambari ya kitambulisho na maelezo ya malipo.',
            'Wageni wa ofisi yetu: jina, nambari ya kitambulisho, nambari ya simu, shirika, unayemtembelea, saa za kuingia na kutoka, na picha za CCTV pale jengo lina kamera.',
          ],
        },
      ],
    },
    {
      id: 'sensitive',
      title: '3. Data binafsi nyeti',
      blocks: [
        { p: 'Tunashughulikia data nyeti pale tu sheria au kazi inapohitaji, na kwa madhumuni haya pekee:' },
        {
          list: [
            'Afya: vyeti vya ugonjwa vya wafanyakazi, vyeti vya kufaa kazini, rekodi za bima ya afya na taarifa za ulemavu, na taarifa za ulemavu ambazo waombaji kazi huchagua kutoa, ili kusimamia likizo ya ugonjwa na bima ya afya na kufanya marekebisho yanayofaa.',
            'Maelezo ya familia na hali ya ndoa: hali ya ndoa ya wafanyakazi na majina ya wenzi, watoto na wategemezi wengine, ili kurekodi jamaa wa karibu, kuandikisha wategemezi kwenye bima ya afya na SHA, na kurekodi wanufaika.',
            'Jinsia: jinsia pekee, kwa wafanyakazi, waombaji kazi na wategemezi, kama inavyohitajika kwa rekodi za ajira, NSSF, SHA, KRA na bima.',
            'Kuingia kwa bayometriki: baadhi ya simu na vifaa vya POS hukuruhusu kuingia kwa alama ya kidole au uso. Ukaguzi hufanyika kwenye kifaa. Receipters haipokei wala kuhifadhi alama za vidole au violezo vya uso.',
          ],
        },
        {
          p: 'Hatukusanyi asili ya rangi au kabila, imani za kidini au kifalsafa, mwelekeo wa kimapenzi, data ya kijenetiki wala eneo la GPS kama data nyeti.',
        },
      ],
    },
    {
      id: 'use',
      title: '4. Kwa nini tunatumia data yako, na msingi wetu wa kisheria',
      blocks: [
        {
          list: [
            'Kutoa huduma zetu chini ya mkataba wetu nawe: kufungua akaunti, kutoa na kuhifadhi risiti, kuendesha POS, kuchakata malipo, kulipa fedha, ankara na huduma kwa wateja.',
            'Kutimiza wajibu wa kisheria: rekodi za KRA eTIMS na kodi, ukaguzi wa kupambana na utakatishaji fedha kwenye malipo, rekodi za ajira, NSSF, SHA na Ada ya Nyumba, na maombi ya mamlaka.',
            'Kwa maslahi yetu halali, yakisawazishwa na haki zako: kulinda mifumo yetu, kuzuia ulaghai, kuboresha bidhaa zetu na kujibu maswali.',
            'Kwa idhini yako: barua pepe za matangazo na majarida, mahali ulipo kwa hiari, na vidakuzi visivyo muhimu. Unaweza kuondoa idhini wakati wowote.',
          ],
        },
        { p: 'Hatuuzi data yako binafsi, na hatufanyi maamuzi kukuhusu kwa kutegemea uchakataji wa kiotomatiki pekee yenye athari za kisheria au athari kubwa kama hizo.' },
      ],
    },
    {
      id: 'share',
      title: '5. Tunashiriki na nani',
      blocks: [
        {
          list: [
            'Wafanyabiashara: risiti na maelezo ya muamala huenda kwa mfanyabiashara uliyenunua kwake, na shughuli za mfanyakazi huenda kwa mfanyabiashara unayemfanyia kazi.',
            'Watoa huduma wanaohifadhi au kuendesha mifumo yetu kwa niaba yetu chini ya masharti ya uchakataji data: Amazon Web Services (uhifadhi), Google Cloud na Firebase (hifadhidata), Resend (kutuma barua pepe) na GitHub (msimbo).',
            'WhatsApp (Meta): ukichagua kuzungumza nasi kupitia WhatsApp, nambari yako ya simu, jina na ujumbe hushughulikiwa na WhatsApp chini ya sera yake ya faragha.',
            'Washirika wa malipo: waendeshaji wa pesa za simu, benki na wachakataji wa kadi, ili kukamilisha na kulipa malipo.',
            'Mamlaka: Mamlaka ya Mapato Kenya (KRA) kwa eTIMS, na mahakama, wasimamizi au polisi pale sheria inapohitaji.',
            'Mnunuzi wa biashara yetu, ikiwa Receipters itaunganishwa au kuuzwa, chini ya ulinzi uleule wa sera hii.',
          ],
        },
      ],
    },
    {
      id: 'transfers',
      title: '6. Uhamisho nje ya Kenya',
      blocks: [
        {
          p: 'Baadhi ya watoa huduma wetu huhifadhi au kuchakata data nje ya Kenya: Amazon Web Services nchini Ayalandi, na Google Cloud, Resend na GitHub nchini Marekani.',
        },
        {
          p: 'Tunahamisha data tu kama Sheria ya Ulinzi wa Data, 2019 inavyoruhusu. Kila mtoa huduma amefungwa na masharti ya uchakataji data, ana vyeti vya usalama vinavyotambulika kama ISO 27001 na SOC 2, na husimba data inaposafirishwa na inapohifadhiwa.',
        },
      ],
    },
    {
      id: 'security',
      title: '7. Jinsi tunavyoilinda',
      blocks: [
        {
          p: 'Data husimbwa inaposafirishwa (HTTPS) na inapohifadhiwa. Manenosiri huhifadhiwa kwa njia ya hash pekee. Akaunti hufungwa baada ya majaribio mengi ya nenosiri lisilo sahihi, vipindi huisha muda, na kuingia hutumia nambari za siri za mara moja. Ufikiaji wa mifumo yetu ni kwa watu waliotajwa tu, na kila badiliko la msimbo hukaguliwa kabla ya kutolewa.',
        },
        {
          p: 'Ukiukaji ukihatarisha data yako binafsi, tutaarifu ODPC ndani ya saa 72 na kukujulisha bila kuchelewa, kama sheria inavyotaka.',
        },
      ],
    },
    {
      id: 'retention',
      title: '8. Tunaihifadhi kwa muda gani',
      blocks: [
        {
          list: [
            'Data ya akaunti na risiti: akaunti yako ikiwa wazi. Ukifuta akaunti yako, tunaifuta, isipokuwa rekodi ambazo sheria inatutaka kuhifadhi.',
            'Rekodi za kodi, ankara na malipo: kwa muda unaotakiwa na Sheria ya Taratibu za Kodi na kanuni za malipo, kwa kawaida miaka mitano.',
            'Rekodi za wafanyakazi: kwa muda unaotakiwa na sheria za ajira na kodi baada ya ajira kuisha.',
            'Maombi ya kazi: hadi nafasi ijazwe na maswali yoyote kuhusu uamuzi yamalizike, isipokuwa ujiunge nasi au utuombe tuhifadhi maelezo yako kwa nafasi za baadaye.',
            'Maswali na orodha za matangazo: hadi utuombe tuache au usihitaji tena msaada wetu.',
          ],
        },
      ],
    },
    {
      id: 'rights',
      title: '9. Haki zako',
      blocks: [
        { p: 'Chini ya Sheria ya Ulinzi wa Data, 2019 una haki ya:' },
        {
          list: [
            'kuelezwa jinsi data yako binafsi inavyotumika;',
            'kupata nakala ya data yako binafsi;',
            'kurekebishiwa data isiyo sahihi au isiyokamilika;',
            'kufutiwa data yako pale tusipokuwa na sababu ya kuihifadhi;',
            'kupinga uchakataji, ikiwemo kwa matangazo;',
            'kupokea data yako katika muundo wa kawaida na kuituma kwa huduma nyingine;',
            'kuondoa idhini wakati wowote.',
          ],
        },
        {
          p: 'Tuma barua pepe kwa support@receipters.com au kwa Afisa wetu wa Ulinzi wa Data kupitia godira@receipters.com. Tunalenga kujibu maombi ya kupata data ndani ya siku 7 na maombi ya kurekebisha au kufuta ndani ya siku 14. Unaweza kufuta akaunti yako mwenyewe kwenye ukurasa wa Futa akaunti.',
        },
        { p: 'Ikiwa hujaridhika na jinsi tunavyoshughulikia data yako, unaweza kuwasilisha malalamiko kwa Ofisi ya Kamishna wa Ulinzi wa Data kupitia www.odpc.go.ke.' },
      ],
    },
    {
      id: 'children',
      title: '10. Watoto',
      blocks: [
        {
          p: 'Huduma zetu si za mtu yeyote aliye chini ya miaka 18. Hatukusanyi kwa kujua data ya mtoto bila idhini ya mzazi au mlezi. Ukidhani tuna data ya mtoto, tuma barua pepe kwa info@receipters.com nasi tutaifuta.',
        },
      ],
    },
    {
      id: 'changes',
      title: '11. Mabadiliko ya sera hii',
      blocks: [
        {
          p: 'Tutasasisha ukurasa huu na tarehe yake ya kuanza kutumika desturi zetu zikibadilika. Badiliko likiwa kubwa, tutawajulisha pia wenye akaunti kwa barua pepe au ndani ya programu.',
        },
      ],
    },
    {
      id: 'contact',
      title: '12. Wasiliana nasi',
      blocks: [
        {
          list: [
            'Receipters Technologies Limited, Kifaru Building, Ofisi 12, Mombasa Road, Nairobi, Kenya',
            'Afisa wa Ulinzi wa Data: Gordon Odira, godira@receipters.com',
            'Maswali ya jumla: info@receipters.com, +254 700 031512',
          ],
        },
      ],
    },
  ],
};
