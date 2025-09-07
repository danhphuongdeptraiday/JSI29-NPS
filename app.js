const movies = [
  {
    name: "abc123",
    videoIframe: ``,
    description: `Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book. It has survived not only five centuries, but also the leap into electronic typesetting, remaining esse`,
    movieImage: "https://occ-0-3687-64.1.nflxso.net/dnm/api/v6/Qs00mKCpRvrkl3HZAN5KwEL1kpE/AAAABTEJY3NQXdDPA26uhVDr0VkWOxaQM1zia4ilDYTxPq0XCJ-kLZDkvkkT7AnF5cmDvjuLr4mTXTpRSYSR0La7D8mGkXoqu9eDzVI.webp?r=6b0"
  },
  {
    name: "abc123",
    videoIframe: ``,
    description: `Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book. It has survived not only five centuries, but also the leap into electronic typesetting, remaining esse`,
    movieImage: "https://occ-0-3687-64.1.nflxso.net/dnm/api/v6/Qs00mKCpRvrkl3HZAN5KwEL1kpE/AAAABSLWtcTuIu0ZN14Y9VsePGD-dcMXoLyyQpFtESRbYiiGi0gYXG3fOFoVzWbhX4TZQpUTpgyO4cL6L30iKaSN9sn4aw_45CQ24N_vXXz15-FMadI31JyfFqg6CI527spOF7Mc.jpg?r=9fe"
  },
  { 
    name: "abc123",
    videoIframe: ``,
    description: `Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book. It has survived not only five centuries, but also the leap into electronic typesetting, remaining esse`,
    movieImage: "https://occ-0-3687-64.1.nflxso.net/dnm/api/v6/Qs00mKCpRvrkl3HZAN5KwEL1kpE/AAAABW5ZaeCAwq_AactZgu6sHTd_ywxp1TLscJjRWbktlVVFxzWdt5fxoBbSeO8AjoCu1RqaXpqsHqTy7c_puvVuRR6MOczwu6PHGafx5gXtsJlvtoE8jKPeBjKRpBximHhFOOhRz9lCZIWEFhoepJH-CMTAlqqjdIQSxn4.webp?r=361"
  },
  {
    name: "abc123",
    videoIframe: ``,
    description: `Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book. It has survived not only five centuries, but also the leap into electronic typesetting, remaining esse`,
    movieImage: "https://occ-0-3687-64.1.nflxso.net/dnm/api/v6/Qs00mKCpRvrkl3HZAN5KwEL1kpE/AAAABTujJ8Pxuhx7zphxbl0cANw-uyxikg89lr37Yb6N0_GNoUyO3rbpc2EhIuaR2gGPCNn3oL5A_vBpVIovJkBGHbEJD4vLwCezaEiKl_lRyw92skV4F2Fa5rL6pLrlYHdMAcQV.jpg?r=f29"
  },
  {
    name: "abc123",
    videoIframe: ``,
    description: `Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book. It has survived not only five centuries, but also the leap into electronic typesetting, remaining esse`,
    movieImage: "https://occ-0-3687-64.1.nflxso.net/dnm/api/v6/Qs00mKCpRvrkl3HZAN5KwEL1kpE/AAAABamAkopmrD-rWvxVwMu06Ifn4pKJGcJ7Lfz8yPkFGo9NRjoGQBnAV6ZvY49YVBKMlkclMM_KIZI55MnQJDYndS2FruYTNerOh3A.webp?r=4ee"
  },
  {
    name: "abc123",
    videoIframe: ``,
    description: `Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book. It has survived not only five centuries, but also the leap into electronic typesetting, remaining esse`,
    movieImage: "https://occ-0-3687-64.1.nflxso.net/dnm/api/v6/Qs00mKCpRvrkl3HZAN5KwEL1kpE/AAAABfueze-AIxH1YTlUKaaBCViv91dz2BEpAMHlErqzOms5XYnW-sy3eij9S3CBq_axtOfWYjFqyjNRAunahwGzC1cz4K-P8tEN20mUzGQB5pGHeNiFBK5gWWuC8hfAPlpypeoI.jpg?r=f0b"
  },
  {
    name: "abc123",
    videoIframe: ``,
    description: `Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book. It has survived not only five centuries, but also the leap into electronic typesetting, remaining esse`,
    movieImage: "https://occ-0-3687-64.1.nflxso.net/dnm/api/v6/Qs00mKCpRvrkl3HZAN5KwEL1kpE/AAAABR9L8LfsAWkxlMbHulAnG0UWK8JLTA8GpkhYGBOc2Fr6b7leWOorIxH218pnsNAolR-lmCsipuhPJv0SWRxkmssfjC1pFHOMNCfN8RxR9h9eeBmjXMv5r_TkXr2jPyUdA9dt.jpg?r=6e4"
  },
  {
    name: "abc123",
    videoIframe: ``,
    description: `Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book. It has survived not only five centuries, but also the leap into electronic typesetting, remaining esse`,
    movieImage: "https://occ-0-3687-64.1.nflxso.net/dnm/api/v6/Qs00mKCpRvrkl3HZAN5KwEL1kpE/AAAABbFABuhZRAqdkLAWDtTGdlO6of8CzT_l8PCyXvZXiRXSuHYOwAUtYkIy8571jlRVDvpKoPOXHr7hBZ2YVOv8xkkj93sHLd2S0nw.webp?r=42c"
  },
  {
    name: "abc123",
    videoIframe: ``,
    description: `Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book. It has survived not only five centuries, but also the leap into electronic typesetting, remaining esse`,
    movieImage: "https://occ-0-3687-64.1.nflxso.net/dnm/api/v6/Qs00mKCpRvrkl3HZAN5KwEL1kpE/AAAABU8UBUMup2RY980fgRAQe9D95--HVCewB-hNgQj7cW4hBu1kLwT33J3vWCSRIQhUxXHRK9_RbyCgCwL-d4UfKv74MSOq0Y7Jpik.webp?r=ef8"
  },
  {
    name: "abc123",
    videoIframe: ``,
    description: `Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book. It has survived not only five centuries, but also the leap into electronic typesetting, remaining esse`,
    movieImage: "https://occ-0-3687-64.1.nflxso.net/dnm/api/v6/Qs00mKCpRvrkl3HZAN5KwEL1kpE/AAAABdUmBnCwdFq5eN9cPsOO2kQSfXj-lM2j7X3bgklNKT1IhRo2iJTOeMetHlE9v2GvB-Yrb3CaX2BtZPBj89Q8urV3_kRfReNVlAz2kd89avLEPwb0RUBJ5JeP3UQWTm4TdjaC.jpg?r=3c9"
  },
  {
    name: "abc123",
    videoIframe: ``,
    description: `Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book. It has survived not only five centuries, but also the leap into electronic typesetting, remaining esse`,
    movieImage: "https://occ-0-3687-64.1.nflxso.net/dnm/api/v6/Qs00mKCpRvrkl3HZAN5KwEL1kpE/AAAABdKljV8_z6fs8aNNqICkV931kyXH6W70kjjOINfsRBa8VRKB2NEgiuWgWAjhpPrmTOQ68M3MGJwkz3LQTy07wGiS9qbFsu4gwgli43giFmUnQmWGaocOI8vUf5eCKRnIGFRQ.jpg?r=1f2"
  },
  {
    name: "abc123",
    videoIframe: ``,
    description: `Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book. It has survived not only five centuries, but also the leap into electronic typesetting, remaining esse`,
    movieImage: "https://occ-0-3687-64.1.nflxso.net/dnm/api/v6/Qs00mKCpRvrkl3HZAN5KwEL1kpE/AAAABamAkopmrD-rWvxVwMu06Ifn4pKJGcJ7Lfz8yPkFGo9NRjoGQBnAV6ZvY49YVBKMlkclMM_KIZI55MnQJDYndS2FruYTNerOh3A.webp?r=4ee"
  }
];
